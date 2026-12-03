
import { Canvas } from '@react-three/fiber'
import { Grid, useGLTF } from '@react-three/drei'
import {
  ArrowLeft,
  ArrowsClockwise,
  ArrowsOutCardinal,
  Camera,
  HandPalm,
  Lock,
  LockOpen,
  Minus,
  Plus,
  SpinnerGap,
  WarningCircle,
} from '@phosphor-icons/react'
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { PointerEvent } from 'react'
import { Box3, Mesh, Vector3 } from 'three'
import { detectGesture } from '../services/gestureMath'
import { HandTracker } from '../services/handTracker'
import type { TrackedHand } from '../services/handTracker'
import './PlacementScreen.css'

type PlacementScreenProps = {
  onExit: () => void
  modelPath?: string
}
type CameraState =
  | 'permission'
  | 'loading'
  | 'ready'
  | 'denied'
  | 'unavailable'
  | 'error'
type ObjectState = 'adjusting' | 'placed' | 'locked'
type TrackingState =
  | 'off'
  | 'initialising'
  | 'no-hand'
  | 'active'
  | 'error'
type Transform = {
  x: number
  y: number
  scale: number
  rotation: number
}
type HeldGesture = {
  kind: string
  started: number
  triggered: boolean
}

const chairUrl = '/modern%20chair%2011%20fbx_163838.glb'

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const INITIAL_TRANSFORM: Transform = {
  x: 0,
  y: -0.22,
  scale: 1,
  rotation: 0,
}

const ROTATION_DEAD_ZONE = 0.008
// MediaPipe hand skeleton connections (21 landmarks)
const HAND_CONNECTIONS: [number, number][] = [
  // Thumb
  [0, 1], [1, 2], [2, 3], [3, 4],

  // Index finger
  [0, 5], [5, 6], [6, 7], [7, 8],

  // Middle finger
  [5, 9], [9, 10], [10, 11], [11, 12],

  // Ring finger
  [9, 13], [13, 14], [14, 15], [15, 16],

  // Little finger
  [13, 17], [17, 18], [18, 19], [19, 20],

  // Palm
  [0, 17],
]
const ROTATION_SENSITIVITY = 2.4
const ROTATION_MAX_FRAME_STEP = 0.22

const describeCameraError = (error: unknown) => {
  if (error instanceof Error || error instanceof DOMException) {
    return {
      name: error.name || 'Error',
      message:
        error.message || 'No message was provided by the browser.',
    }
  }

  return {
    name: 'UnknownError',
    message: String(error) || 'No message was provided by the browser.',
  }
}

const waitForVideoMetadata = (video: HTMLVideoElement) =>
  new Promise<void>((resolve, reject) => {
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      resolve()
      return
    }

    let timeout = 0

    const cleanup = () => {
      window.clearTimeout(timeout)
      video.removeEventListener('loadedmetadata', onMetadata)
      video.removeEventListener('error', onError)
    }

    const succeed = () => {
      cleanup()
      resolve()
    }

    const fail = (error: DOMException) => {
      cleanup()
      reject(error)
    }

    const onMetadata = () => succeed()

    const onError = () => {
      const mediaError = video.error
      fail(
        new DOMException(
          mediaError
            ? `The video element reported MediaError code ${mediaError.code} before metadata was available.`
            : 'The video element emitted an error before metadata was available.',
          'NotReadableError',
        ),
      )
    }

    video.addEventListener('loadedmetadata', onMetadata, { once: true })
    video.addEventListener('error', onError, { once: true })

    timeout = window.setTimeout(
      () =>
        fail(
          new DOMException(
            'Timed out after 7 seconds waiting for loadedmetadata.',
            'TimeoutError',
          ),
        ),
      7000,
    )
  })

function ChairModel({
  transform,
  modelPath,
}: {
  transform: Transform
  modelPath: string
}) {
  const { scene } = useGLTF(modelPath)

  const model = useMemo(() => {
    const clone = scene.clone(true)

    // Reset the cloned root transform before measuring the model.
    clone.position.set(0, 0, 0)
    clone.rotation.set(0, 0, 0)
    clone.scale.set(1, 1, 1)
    clone.updateMatrixWorld(true)

    const originalBox = new Box3().setFromObject(clone)
    const originalSize = originalBox.getSize(new Vector3())

    const maxDimension = Math.max(
      originalSize.x,
      originalSize.y,
      originalSize.z,
      0.01,
    )

    // Normalise the longest model dimension to 1.45 units.
    clone.scale.setScalar(1.45 / maxDimension)
    clone.updateMatrixWorld(true)

    // Centre the scaled model around its own origin.
    const scaledBox = new Box3().setFromObject(clone)
    const center = scaledBox.getCenter(new Vector3())

    clone.position.sub(center)

    // Enable shadow casting and receiving on furniture meshes.
    clone.traverse((child) => {
      if (child instanceof Mesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
    clone.updateMatrixWorld(true)

    return clone
  }, [scene])

  return (
    <group
      position={[transform.x, transform.y, 0]}
      rotation={[0, transform.rotation, 0]}
      scale={transform.scale}
    >
      <primitive object={model} />
    </group>
  )
}

function ChairFallback() {
  return (
    <mesh>
      <boxGeometry args={[1.1, 0.8, 1]} />
      <meshStandardMaterial color="#9b5cf2" />
    </mesh>
  )
}

function ChairCanvas({
  transform,
  modelPath,
  showGrid,
}: {
  transform: Transform
  modelPath: string
  showGrid: boolean
}) {
  return (
    <Canvas
      className="placement-three"
      camera={{ position: [0, 1.4, 3.4], fov: 42 }}
      gl={{
        alpha: true,
        preserveDrawingBuffer: true,
      }}
      shadows
    >
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[2, 4, 3]}
        intensity={2.2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Shadow-catching floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.75, 0]}
        receiveShadow
      >
        <planeGeometry args={[10, 10]} />
        <shadowMaterial
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* COSY perspective floor grid */}
      <Grid
        position={[0, -0.745, 0]}
        cellSize={0.25}
        cellThickness={0.5}
        cellColor="#c9b3e8"
        sectionSize={1}
        sectionThickness={1.2}
        sectionColor="#9b5cf2"
        visible={showGrid}
        fadeDistance={6}
        fadeStrength={1}
        infiniteGrid
      />
      <Suspense fallback={<ChairFallback />}>
        <ChairModel
          transform={transform}
          modelPath={modelPath}
        />
      </Suspense>
    </Canvas>
  )
}

function getTwoHandDistance(hands: TrackedHand[]): number | null {
  if (hands.length < 2) return null

  const first = hands[0].landmarks[9]
  const second = hands[1].landmarks[9]

  if (!first || !second) return null

  return Math.hypot(first.x - second.x, first.y - second.y)
}

export function PlacementScreen({
  onExit,
  modelPath = chairUrl,
}: PlacementScreenProps) {

  const videoRef = useRef<HTMLVideoElement>(null)
  const landmarksCanvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const trackerRef = useRef<HandTracker | null>(null)
  const frameRef = useRef<number | null>(null)

  const transformRef = useRef<Transform>({ ...INITIAL_TRANSFORM })
  const objectStateRef = useRef<ObjectState>('adjusting')

  const previousAngleRef = useRef<number | null>(null)
  const previousHandDistanceRef = useRef<number | null>(null)

  // One-hand pinch scaling
  const pinchActiveRef = useRef(false)
  const previousPinchDistanceRef = useRef<number | null>(null)

  const heldGestureRef = useRef<HeldGesture>({
    kind: 'neutral',
    started: 0,
    triggered: false,
  })

  const dragPointRef = useRef<{ x: number; y: number } | null>(null)

  const [cameraState, setCameraState] =
    useState<CameraState>('permission')
  const [objectState, setObjectState] =
    useState<ObjectState>('adjusting')
  const [transform, setTransform] =
    useState<Transform>({ ...INITIAL_TRANSFORM })
  const scalePercentage = Math.round(
    ((transform.scale - 0.45) / (1.85 - 0.45)) * 100,
  )
  const rotationDegrees =
    ((Math.round(
      ((transform.rotation * 180) / Math.PI) % 360,
    ) + 360) % 360)
  const [tracking, setTracking] = useState<TrackingState>('off')
  const [action, setAction] = useState('Touch controls ready')
  const [detail, setDetail] = useState(
    'Start the camera to preview the chair. This is a camera-assisted overlay, not spatial AR.',
  )
  const [cameraDiagnostic, setCameraDiagnostic] = useState('')
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null)
  const [captureError, setCaptureError] = useState('')
  const [showGrid, setShowGrid] = useState(true)

  const updateTransform = useCallback((update: Partial<Transform>) => {
    if (objectStateRef.current === 'locked') return

    transformRef.current = {
      ...transformRef.current,
      ...update,
    }

    setTransform({ ...transformRef.current })
  }, [])

  const setStateMessage = useCallback(
    (state: ObjectState, message: string) => {
      objectStateRef.current = state
      setObjectState(state)
      setAction(message)
    },
    [],
  )

  const stopResources = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current)
    }

    frameRef.current = null

    trackerRef.current?.close()
    trackerRef.current = null

    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null

    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
  }, [])

  useEffect(() => stopResources, [stopResources])

  const failCamera = useCallback(
    (stage: string, error: unknown) => {
      const { name, message } = describeCameraError(error)

      stopResources()

      setCameraDiagnostic(`Stage: ${stage} Â· [${name}] ${message}`)

      setCameraState(
        name === 'NotAllowedError' || name === 'SecurityError'
          ? 'denied'
          : 'error',
      )

      setDetail(
        name === 'NotAllowedError'
          ? 'Camera permission was denied. Allow camera access in your browser, then retry.'
          : 'COSY could not finish camera startup. Read the diagnostic, then retry.',
      )
    },
    [stopResources],
  )

  const drawLandmarks = useCallback((hands: TrackedHand[]) => {
    const canvas = landmarksCanvasRef.current
    const video = videoRef.current

    if (!canvas || !video) return

    const context = canvas.getContext('2d')
    if (!context) return

    const width = video.clientWidth
    const height = video.clientHeight

    if (canvas.width !== width) canvas.width = width
    if (canvas.height !== height) canvas.height = height

    context.clearRect(0, 0, width, height)

    for (const hand of hands) {
      const points = hand.landmarks

      const getPoint = (index: number) => ({
        x: points[index].x * width,
        y: points[index].y * height,
      })

      // 1. Draw connected hand skeleton
      context.lineWidth = 3
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.strokeStyle = '#65E69A'
      context.shadowColor = 'rgba(101, 230, 154, 0.45)'
      context.shadowBlur = 5

      for (const [start, end] of HAND_CONNECTIONS) {
        const a = getPoint(start)
        const b = getPoint(end)

        context.beginPath()
        context.moveTo(a.x, a.y)
        context.lineTo(b.x, b.y)
        context.stroke()
      }

      context.shadowBlur = 0

      // 2. Draw joint markers with distinct fingertip colours
      for (let i = 0; i < points.length; i++) {
        const point = getPoint(i)

        const isThumbTip = i === 4
        const isIndexTip = i === 8
        const isOtherTip = [12, 16, 20].includes(i)

        context.beginPath()
        context.arc(
          point.x,
          point.y,
          isThumbTip || isIndexTip ? 7 : isOtherTip ? 4 : 3.5,
          0,
          Math.PI * 2,
        )

        if (isThumbTip) {
          context.fillStyle = '#FFD54F'
        } else if (isIndexTip) {
          context.fillStyle = '#42C8FF'
        } else if (isOtherTip) {
          context.fillStyle = 'rgba(255,255,255,0.45)'
        } else {
          context.fillStyle = '#FFFFFF'
        }

        context.fill()

        context.lineWidth = 1.5
        context.strokeStyle = '#299D63'
        context.stroke()
      }
      // 3. Highlight thumb-to-index pinch distance
      const thumb = getPoint(4)
      const index = getPoint(8)

      context.beginPath()
      context.moveTo(thumb.x, thumb.y)
      context.lineTo(index.x, index.y)

      context.strokeStyle = '#42C8FF'
      context.lineWidth = 3
      context.setLineDash([5, 4])
      context.stroke()
      context.setLineDash([])

      // 3. Draw palm tracking ring
      const wrist = getPoint(0)
      const middleBase = getPoint(9)

      const palmCenter = {
        x: (wrist.x + middleBase.x) / 2,
        y: (wrist.y + middleBase.y) / 2,
      }

      const palmRadius =
        Math.hypot(
          middleBase.x - wrist.x,
          middleBase.y - wrist.y,
        ) * 0.75

      context.beginPath()
      context.arc(
        palmCenter.x,
        palmCenter.y,
        palmRadius,
        0,
        Math.PI * 2,
      )

      context.strokeStyle = 'rgba(101, 230, 154, 0.75)'
      context.lineWidth = 2
      context.setLineDash([6, 5])
      context.stroke()
      context.setLineDash([])
    }
  }, [])

  const startTracking = useCallback(async () => {
    const video = videoRef.current
    if (!video) return

    setTracking('initialising')
    setAction('Tracking initialising')

    try {
      const tracker = new HandTracker()
      await tracker.initialise()

      if (!videoRef.current || !streamRef.current) {
        tracker.close()
        return
      }

      trackerRef.current?.close()
      trackerRef.current = tracker

      let lastRun = 0

      const loop = (time: number) => {
        if (!trackerRef.current || !videoRef.current) return

        if (time - lastRun > 75) {
          lastRun = time

          const result = tracker.detect(videoRef.current)
          const hands = result.hands.filter(
            (hand) => hand.landmarks.length >= 21,
          )

          drawLandmarks(hands)

          if (hands.length === 0) {
            setTracking('no-hand')
            setAction(
              objectStateRef.current === 'locked'
                ? 'Position locked'
                : 'Hand not detected Â· use touch controls',
            )

            previousAngleRef.current = null
            previousHandDistanceRef.current = null
            pinchActiveRef.current = false
            previousPinchDistanceRef.current = null

            heldGestureRef.current = {
              kind: 'neutral',
              started: 0,
              triggered: false,
            }
          } else {
            setTracking('active')

            const now = performance.now()
            const lockedNow = objectStateRef.current === 'locked'

            // Two-hand mode has priority over all single-hand gestures.
            if (hands.length >= 2) {
              previousAngleRef.current = null
              pinchActiveRef.current = false
              previousPinchDistanceRef.current = null

              heldGestureRef.current = {
                kind: 'neutral',
                started: 0,
                triggered: false,
              }

              const currentDistance = getTwoHandDistance(hands)
              const previousDistance = previousHandDistanceRef.current

              if (
                currentDistance !== null &&
                previousDistance !== null
              ) {
                const difference = currentDistance - previousDistance

                if (!lockedNow && Math.abs(difference) > 0.008) {
                  const nextScale = clamp(
                    transformRef.current.scale + difference * 1.8,
                    0.45,
                    1.85,
                  )

                  updateTransform({ scale: nextScale })

                  setAction(
                    difference > 0
                      ? 'Scaling furniture larger'
                      : 'Scaling furniture smaller',
                  )
                } else if (lockedNow) {
                  setAction('Position locked')
                } else {
                  setAction(
                    'Two hands detected Â· move hands apart or together',
                  )
                }
              } else if (!lockedNow) {
                setAction('Two hands detected Â· preparing scale')
              }

              previousHandDistanceRef.current = currentDistance
            } else {
              previousHandDistanceRef.current = null

              const signal = detectGesture(hands[0].landmarks)

              // Held gestures have their own mode and cooldown.
              if (
                signal.kind === 'thumb-up' ||
                signal.kind === 'thumb-down' ||
                signal.kind === 'fist'
              ) {
                previousAngleRef.current = null

                const held = heldGestureRef.current

                if (held.kind !== signal.kind) {
                  heldGestureRef.current = {
                    kind: signal.kind,
                    started: now,
                    triggered: false,
                  }
                } else if (
                  !held.triggered &&
                  now - held.started >= 700
                ) {
                  heldGestureRef.current.triggered = true

                  if (
                    signal.kind === 'fist' &&
                    objectStateRef.current === 'adjusting'
                  ) {
                    setStateMessage('placed', 'Furniture placed')
                  }

                  if (
                    signal.kind === 'thumb-up' &&
                    objectStateRef.current !== 'locked'
                  ) {
                    setStateMessage('locked', 'Position locked')
                  }

                  if (
                    signal.kind === 'thumb-down' &&
                    objectStateRef.current === 'locked'
                  ) {
                    setStateMessage('placed', 'Position unlocked')
                  }
                } else if (held.triggered) {
                  if (signal.kind === 'fist') {
                    setAction(
                      objectStateRef.current === 'adjusting'
                        ? 'Hold fist to place furniture'
                        : 'Furniture placed',
                    )
                  } else if (signal.kind === 'thumb-up') {
                    setAction('Position locked')
                  } else {
                    setAction(
                      objectStateRef.current === 'locked'
                        ? 'Position locked'
                        : 'Position unlocked',
                    )
                  }
                }
              } else {
                heldGestureRef.current = {
                  kind: 'neutral',
                  started: 0,
                  triggered: false,
                }

                const points = hands[0].landmarks

                // Calculate thumb-to-index distance relative to palm size.
                const palmSize = Math.max(
                  Math.hypot(
                    points[0].x - points[9].x,
                    points[0].y - points[9].y,
                  ),
                  0.001,
                )

                const pinchDistance =
                  Math.hypot(
                    points[4].x - points[8].x,
                    points[4].y - points[8].y,
                  ) / palmSize

                // Start pinch below 0.55.
                // Allow some movement while the pinch remains active.
                const isPinching = pinchActiveRef.current
                  ? pinchDistance < 0.95
                  : pinchDistance < 0.55

                if (isPinching) {
                  previousAngleRef.current = null

                  if (!pinchActiveRef.current) {
                    pinchActiveRef.current = true
                    previousPinchDistanceRef.current = pinchDistance

                    setAction('Pinch detected Â· move fingers to scale')
                  } else {
                    const previousPinch =
                      previousPinchDistanceRef.current

                    if (previousPinch !== null && !lockedNow) {
                      const difference = pinchDistance - previousPinch

                      if (Math.abs(difference) > 0.015) {
                        const nextScale = clamp(
                          transformRef.current.scale + difference * 1.2,
                          0.45,
                          1.85,
                        )

                        updateTransform({ scale: nextScale })

                        setAction(
                          difference > 0
                            ? 'Pinch scaling Â· furniture larger'
                            : 'Pinch scaling Â· furniture smaller',
                        )
                      }
                    } else if (lockedNow) {
                      setAction('Position locked')
                    }

                    previousPinchDistanceRef.current = pinchDistance
                  }
                } else {
                  pinchActiveRef.current = false
                  previousPinchDistanceRef.current = null

                  if (signal.kind === 'open' && !lockedNow) {
                    const previousAngle = previousAngleRef.current
                    const currentAngle = signal.angle

                    if (previousAngle !== null) {
                      const rawDifference = Math.atan2(
                        Math.sin(currentAngle - previousAngle),
                        Math.cos(currentAngle - previousAngle),
                      )

                      if (Math.abs(rawDifference) > ROTATION_DEAD_ZONE) {
                        const stableDifference = clamp(
                          rawDifference,
                          -ROTATION_MAX_FRAME_STEP,
                          ROTATION_MAX_FRAME_STEP,
                        )

                        updateTransform({
                          rotation:
                            transformRef.current.rotation +
                            stableDifference * ROTATION_SENSITIVITY,
                        })

                        setAction('Rotating furniture Â· keep turning your wrist')
                      }
                    } else {
                      setAction('Open hand detected Â· rotate your wrist')
                    }

                    previousAngleRef.current = currentAngle
                  } else {
                    previousAngleRef.current = null

                    if (lockedNow) {
                      setAction('Position locked Â· thumbs down to unlock')
                    } else if (signal.kind === 'neutral') {
                      setAction(
                        'Hand detected Â· use pinch, open palm or touch controls',
                      )
                    } else {
                      setAction('Hand detected')
                    }
                  }
                }
              }
            }
          }
        }

        frameRef.current = requestAnimationFrame(loop)
      }

      frameRef.current = requestAnimationFrame(loop)
    } catch {
      trackerRef.current?.close()
      trackerRef.current = null

      setTracking('error')
      setAction('Gesture tracking unavailable')
      setDetail(
        'The camera preview still works. Check your connection and browser support before retrying hand tracking. Touch controls remain available.',
      )
    }
  }, [drawLandmarks, setStateMessage, updateTransform])

  useEffect(() => {
    if (cameraState !== 'ready' || !streamRef.current) return

    let cancelled = false

    const initialiseVideo = async () => {
      const video = videoRef.current

      if (!video) {
        failCamera(
          'video element lookup',
          new DOMException(
            'The preview video element was not mounted after the camera stream was acquired.',
            'InvalidStateError',
          ),
        )
        return
      }

      try {
        video.srcObject = streamRef.current
      } catch (error) {
        failCamera('stream assignment', error)
        return
      }

      try {
        await waitForVideoMetadata(video)
      } catch (error) {
        if (!cancelled) failCamera('video metadata', error)
        return
      }

      try {
        await video.play()
      } catch (error) {
        if (!cancelled) failCamera('video.play()', error)
        return
      }

      if (!cancelled) {
        setDetail(
          'Live camera preview. Use touch controls at any time; hand tracking starts automatically.',
        )
        void startTracking()
      }
    }

    void initialiseVideo()

    return () => {
      cancelled = true
    }
  }, [cameraState, failCamera, startTracking])

  const capturePhoto = () => {
    const video = videoRef.current
    const furnitureCanvas = document.querySelector(
      '.placement-three canvas',
    ) as HTMLCanvasElement | null

    if (!video || !furnitureCanvas || video.readyState < 2) {
      setCaptureError('Camera or furniture preview is not ready. Please try again.')
      return
    }

    try {
      const width = video.videoWidth
      const height = video.videoHeight

      if (!width || !height) {
        setCaptureError('Camera is not ready yet.')
        return
      }

      const outputCanvas = document.createElement('canvas')
      outputCanvas.width = width
      outputCanvas.height = height

      const context = outputCanvas.getContext('2d')

      if (!context) {
        setCaptureError('Unable to create the photo.')
        return
      }

      // Match the camera preview's object-fit: cover behaviour.
      const scale = Math.max(
        width / video.clientWidth,
        height / video.clientHeight,
      )

      const drawWidth = video.clientWidth * scale
      const drawHeight = video.clientHeight * scale

      context.drawImage(
        video,
        (width - drawWidth) / 2,
        (height - drawHeight) / 2,
        drawWidth,
        drawHeight,
      )

      // Add the 3D furniture over the camera image.
      context.drawImage(
        furnitureCanvas,
        0,
        0,
        width,
        height,
      )

      const photo = outputCanvas.toDataURL('image/png')

      setCaptureError('')
      setCapturedPhoto(photo)
    } catch (error) {
      console.error('COSY photo capture failed:', error)
      setCaptureError('Photo capture failed. Please try again.')
    }
  }
  const startCamera = async () => {
    stopResources()
    setCameraDiagnostic('')

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraState('unavailable')
      setCameraDiagnostic(
        'Stage: getUserMedia Â· [UnsupportedError] navigator.mediaDevices.getUserMedia is unavailable in this browser.',
      )
      return
    }

    setCameraState('loading')
    setDetail(
      'Requesting camera access. COSY does not store camera footage.',
    )

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      })

      streamRef.current = stream

      const videoTrack = stream.getVideoTracks()[0]

      if (!videoTrack || videoTrack.readyState !== 'live') {
        throw new DOMException(
          'getUserMedia returned without a live video track.',
          'NotReadableError',
        )
      }

      setCameraState('ready')
    } catch (error) {
      failCamera('getUserMedia', error)
    }
  }

  const exit = () => {
    stopResources()
    onExit()
  }

  const locked = objectState === 'locked'

  const beginDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (locked) return

    dragPointRef.current = {
      x: event.clientX,
      y: event.clientY,
    }

    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const previous = dragPointRef.current

    if (!previous || locked) return

    const x = clamp(
      transformRef.current.x + (event.clientX - previous.x) / 220,
      -1.15,
      1.15,
    )

    const y = clamp(
      transformRef.current.y - (event.clientY - previous.y) / 220,
      -0.9,
      0.75,
    )

    dragPointRef.current = {
      x: event.clientX,
      y: event.clientY,
    }

    updateTransform({ x, y })
    setAction('Moving furniture')
  }

  if (cameraState !== 'ready') {
    return (
      <section className="camera-permission-page">
        <button
          className="placement-back"
          type="button"
          onClick={exit}
        >
          <ArrowLeft size={22} />
          Back to Projects
        </button>

        <div className="permission-card">
          <span className="permission-icon">
            {cameraState === 'loading' ? (
              <SpinnerGap size={42} className="spin" />
            ) : cameraState === 'denied' ||
              cameraState === 'error' ||
              cameraState === 'unavailable' ? (
              <WarningCircle size={42} />
            ) : (
              <Camera size={42} />
            )}
          </span>

          <p className="screen-eyebrow">Camera-assisted preview</p>

          <h1>
            {cameraState === 'permission'
              ? 'Camera access required'
              : cameraState === 'loading'
                ? 'Starting camera'
                : 'Camera unavailable'}
          </h1>

          <p>{detail}</p>

          {cameraDiagnostic && (
            <p className="camera-diagnostic" role="status">
              Diagnostic: {cameraDiagnostic}
            </p>
          )}

          <div className="permission-actions">
            <button
              className="placement-primary"
              type="button"
              onClick={startCamera}
              disabled={cameraState === 'loading'}
            >
              {cameraState === 'permission'
                ? 'Enable camera'
                : 'Retry camera'}
            </button>

            <button
              className="placement-secondary"
              type="button"
              onClick={exit}
            >
              Not now
            </button>
          </div>

          <small>
            Local development works on localhost. A deployed COSY site
            requires HTTPS for camera access.
          </small>
        </div>
      </section>
    )
  }

  return (
    <section
      className="placement-page"
      aria-label="Camera-assisted furniture placement"
    >
      <video
        ref={videoRef}
        className="camera-preview"
        playsInline
        muted
      />

      <canvas
        ref={landmarksCanvasRef}
        className="landmarks-overlay"
        aria-hidden="true"
      />

      <ChairCanvas transform={transform} modelPath={modelPath} showGrid={showGrid} />

      <div
        className="drag-surface"
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={() => {
          dragPointRef.current = null
        }}
        onPointerCancel={() => {
          dragPointRef.current = null
        }}
        aria-label="Drag to move furniture"
      />

      <header className="placement-header">
        <button
          className="icon-circle"
          type="button"
          onClick={exit}
          aria-label="Exit placement"
        >
          <ArrowLeft size={23} />
        </button>

        <div>
          <p>Live experience</p>
          <h1>Camera preview</h1>
        </div>


      </header>

      <div className={`gesture-status gesture-status--${tracking}`}>
        <HandPalm size={19} />

        <div>
          <small>Gesture mode</small>
          <strong>
            {tracking === 'initialising'
              ? 'Tracking initialising'
              : tracking === 'no-hand'
                ? action
                : tracking === 'error'
                  ? 'Tracking unavailable'
                  : action}
          </strong>
        </div>
      </div>
      <div className="scale-indicator">
  <div className="scale-indicator__header">
    <span>OBJECT SCALE</span>
    <strong>{scalePercentage}%</strong>
  </div>

  <div
    className="scale-indicator__track"
    role="progressbar"
    aria-label="Furniture scale"
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={scalePercentage}
  >
    <div
      className="scale-indicator__fill"
      style={{ width: `${scalePercentage}%` }}
    />
  </div>

  <div className="scale-indicator__labels">
    <span>MIN</span>
    <span>MAX</span>
  </div>
</div>

<div className="rotation-indicator">
  <div className="rotation-indicator__icon">
    <ArrowsClockwise size={20} />
  </div>

  <div className="rotation-indicator__content">
    <span>OBJECT ROTATION</span>
    <strong>{rotationDegrees}&#176;</strong>
  </div>
</div>
<p className="placement-detail">{detail}</p>

      <div
        className="placement-controls"
        aria-label="Furniture touch controls"
      >
        <button
          type="button"
          onClick={() =>
            updateTransform({
              scale: clamp(transform.scale - 0.1, 0.45, 1.85),
            })
          }
          disabled={locked}
          aria-label="Reduce chair size"
        >
          <Minus size={20} />
        </button>

        <button
          type="button"
          onClick={() =>
            updateTransform({
              rotation: transform.rotation - 0.2,
            })
          }
          disabled={locked}
          aria-label="Rotate chair left"
        >
          <ArrowsClockwise size={20} />
        </button>

        <button
          className="control-main"
          type="button"
          disabled={locked}
          onClick={() =>
            setStateMessage(
              objectState === 'adjusting' ? 'placed' : 'adjusting',
              objectState === 'adjusting'
                ? 'Furniture placed'
                : 'Furniture adjustable',
            )
          }
        >
          <ArrowsOutCardinal size={21} />
          {objectState === 'adjusting' ? 'Place' : 'Adjust'}
        </button>

        <button
          type="button"
          onClick={() =>
            updateTransform({
              rotation: transform.rotation + 0.2,
            })
          }
          disabled={locked}
          aria-label="Rotate chair right"
        >
          <ArrowsClockwise size={20} className="flip-icon" />
        </button>

        <button
          type="button"
          onClick={() =>
            updateTransform({
              scale: clamp(transform.scale + 0.1, 0.45, 1.85),
            })
          }
          disabled={locked}
          aria-label="Increase chair size"
        >
          <Plus size={20} />
        </button>
      </div>

      <button
        className="grid-control"
        type="button"
        onClick={() => setShowGrid((current) => !current)}
        aria-pressed={showGrid}
        aria-label={showGrid ? "Hide floor grid" : "Show floor grid"}
      >
        Grid: {showGrid ? "ON" : "OFF"}
      </button>
            <button
        className="screenshot-control"
        type="button"
        onClick={capturePhoto}
        aria-label="Take a photo"
        title="Take a photo"
      >
        <Camera size={23} weight="bold" />
      </button>
<button
        className={`lock-control${locked ? ' lock-control--active' : ''}`}
        type="button"
        onClick={() =>
          setStateMessage(
            locked ? 'placed' : 'locked',
            locked ? 'Position unlocked' : 'Position locked',
          )
        }
      >
        {locked ? <LockOpen size={19} /> : <Lock size={19} />}
        {locked ? 'Unlock furniture' : 'Lock furniture'}
      </button>
      {capturedPhoto && (
        <div className="photo-preview-overlay">
          <div className="photo-preview-panel">
            <h2>Your COSY Photo</h2>

            <img
              src={capturedPhoto}
              alt="Captured furniture placement"
            />

            <div className="photo-preview-actions">
              <button
                type="button"
                className="photo-retake"
                onClick={() => setCapturedPhoto(null)}
              >
                Retake
              </button>

              <a
                className="photo-save"
                href={capturedPhoto}
                download={`cosy-furniture-${Date.now()}.png`}
              >
                <Camera size={18} />
                Save Photo
              </a>
            </div>
          </div>
        </div>
      )}

      {captureError && (
        <div className="capture-error" role="alert">
          {captureError}
          <button
            type="button"
            onClick={() => setCaptureError('')}
            aria-label="Dismiss error"
          >
            ×
          </button>
        </div>
      )}
    </section>
  )
}








