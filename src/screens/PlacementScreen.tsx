import { Canvas } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { ArrowLeft, ArrowsClockwise, ArrowsOutCardinal, Camera, HandPalm, Lock, LockOpen, Minus, Plus, SpinnerGap, WarningCircle } from '@phosphor-icons/react'
import { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Box3, Vector3 } from 'three'
import { detectGesture } from '../services/gestureMath'
import { HandTracker } from '../services/handTracker'
import './PlacementScreen.css'

type PlacementScreenProps = { onExit: () => void }
type CameraState = 'permission' | 'loading' | 'ready' | 'denied' | 'unavailable' | 'error'
type ObjectState = 'adjusting' | 'placed' | 'locked'
type Transform = { x: number; y: number; scale: number; rotation: number }
const chairUrl = '/modern%20chair%2011%20fbx_163838.glb'
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const describeCameraError = (error: unknown) => {
  if (error instanceof Error || error instanceof DOMException) return { name: error.name || 'Error', message: error.message || 'No message was provided by the browser.' }
  return { name: 'UnknownError', message: String(error) || 'No message was provided by the browser.' }
}
const waitForVideoMetadata = (video: HTMLVideoElement) => new Promise<void>((resolve, reject) => {
  if (video.readyState >= HTMLMediaElement.HAVE_METADATA) { resolve(); return }

  const cleanup = () => {
    window.clearTimeout(timeout)
    video.removeEventListener('loadedmetadata', onMetadata)
    video.removeEventListener('error', onError)
  }
  const succeed = () => { cleanup(); resolve() }
  const fail = (error: DOMException) => { cleanup(); reject(error) }
  const onMetadata = () => succeed()
  const onError = () => {
    const mediaError = video.error
    fail(new DOMException(mediaError ? `The video element reported MediaError code ${mediaError.code} before metadata was available.` : 'The video element emitted an error before metadata was available.', 'NotReadableError'))
  }

  video.addEventListener('loadedmetadata', onMetadata, { once: true })
  video.addEventListener('error', onError, { once: true })
  const timeout = window.setTimeout(() => fail(new DOMException('Timed out after 7 seconds waiting for loadedmetadata.', 'TimeoutError')), 7000)
})

function ChairModel({ transform }: { transform: Transform }) {
  const { scene } = useGLTF(chairUrl)
  const model = useMemo(() => scene.clone(true), [scene])
  useLayoutEffect(() => {
    const box = new Box3().setFromObject(model)
    const size = box.getSize(new Vector3())
    model.scale.setScalar(1.45 / Math.max(size.x, size.y, size.z, .01))
    const centered = new Box3().setFromObject(model).getCenter(new Vector3())
    model.position.sub(centered)
  }, [model])
  return <group position={[transform.x, transform.y, 0]} rotation={[0, transform.rotation, 0]} scale={transform.scale}><primitive object={model} /></group>
}

function ChairFallback() { return <mesh><boxGeometry args={[1.1, .8, 1]} /><meshStandardMaterial color="#9b5cf2" /></mesh> }

function ChairCanvas({ transform }: { transform: Transform }) {
  return <Canvas className="placement-three" camera={{ position: [0, 0, 3.4], fov: 42 }} gl={{ alpha: true }}>
    <ambientLight intensity={2.2} /><directionalLight position={[2, 3, 4]} intensity={2.8} />
    <Suspense fallback={<ChairFallback />}><ChairModel transform={transform} /></Suspense>
  </Canvas>
}

export function PlacementScreen({ onExit }: PlacementScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const landmarksCanvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const trackerRef = useRef<HandTracker | null>(null)
  const frameRef = useRef<number | null>(null)
  const transformRef = useRef<Transform>({ x: 0, y: -.22, scale: 1, rotation: 0 })
  const previousAngleRef = useRef<number | undefined>(undefined)
  const opennessRef = useRef<number | undefined>(undefined)
  const heldGestureRef = useRef<{ kind: string; started: number; triggered: boolean }>({ kind: 'neutral', started: 0, triggered: false })
  const dragPointRef = useRef<{ x: number; y: number } | null>(null)
  const [cameraState, setCameraState] = useState<CameraState>('permission')
  const [objectState, setObjectState] = useState<ObjectState>('adjusting')
  const objectStateRef = useRef<ObjectState>('adjusting')
  const [transform, setTransform] = useState<Transform>({ x: 0, y: -.22, scale: 1, rotation: 0 })
  const [tracking, setTracking] = useState<'off' | 'initialising' | 'no-hand' | 'active' | 'error'>('off')
  const [action, setAction] = useState('Touch controls ready')
  const [detail, setDetail] = useState('Start the camera to preview the chair. This is a camera-assisted overlay, not spatial AR.')
  const [cameraDiagnostic, setCameraDiagnostic] = useState('')

  const updateTransform = useCallback((update: Partial<Transform>) => {
    if (objectStateRef.current === 'locked') return
    transformRef.current = { ...transformRef.current, ...update }
    setTransform(transformRef.current)
  }, [])
  const setStateMessage = useCallback((state: ObjectState, message: string) => { objectStateRef.current = state; setObjectState(state); setAction(message) }, [])

  const stopResources = useCallback(() => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    frameRef.current = null
    trackerRef.current?.close(); trackerRef.current = null
    streamRef.current?.getTracks().forEach((track) => track.stop()); streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
  }, [])
  useEffect(() => stopResources, [stopResources])

  const failCamera = useCallback((stage: string, error: unknown) => {
    const { name, message } = describeCameraError(error)
    stopResources()
    setCameraDiagnostic(`Stage: ${stage} · [${name}] ${message}`)
    setCameraState(name === 'NotAllowedError' || name === 'SecurityError' ? 'denied' : 'error')
    setDetail(name === 'NotAllowedError' ? 'Camera permission was denied. Allow camera access in your browser, then retry.' : 'COSY could not finish camera startup. Read the diagnostic, then retry.')
  }, [stopResources])

  const drawLandmarks = useCallback((points?: Array<{ x: number; y: number }>) => {
    const canvas = landmarksCanvasRef.current
    const video = videoRef.current
    if (!canvas || !video) return
    const context = canvas.getContext('2d'); if (!context) return
    canvas.width = video.clientWidth; canvas.height = video.clientHeight
    context.clearRect(0, 0, canvas.width, canvas.height)
    if (!points) return
    context.fillStyle = '#D9B504'; context.strokeStyle = '#F27ECA'; context.lineWidth = 2
    points.forEach((point) => { context.beginPath(); context.arc(point.x * canvas.width, point.y * canvas.height, 3.6, 0, Math.PI * 2); context.fill() })
  }, [])

  const startTracking = useCallback(async () => {
    const video = videoRef.current
    if (!video) return
    setTracking('initialising'); setAction('Tracking initialising')
    try {
      const tracker = new HandTracker(); await tracker.initialise(); trackerRef.current = tracker
      let lastRun = 0
      const loop = (time: number) => {
        if (!trackerRef.current || !videoRef.current) return
        if (time - lastRun > 75) {
          lastRun = time
          const result = tracker.detect(videoRef.current)
          drawLandmarks(result.landmarks)
          if (!result.landmarks) { setTracking('no-hand'); setAction(objectStateRef.current === 'locked' ? 'Position locked' : 'Hand not detected'); previousAngleRef.current = undefined; opennessRef.current = undefined }
          else {
            setTracking('active')
            const signal = detectGesture(result.landmarks, previousAngleRef.current)
            const now = performance.now()
            if (signal.kind === 'scale' && objectStateRef.current !== 'locked' && signal.value !== undefined) {
              const previous = opennessRef.current ?? signal.value
              const difference = signal.value - previous
              if (Math.abs(difference) > .018) { updateTransform({ scale: clamp(transformRef.current.scale + difference * .38, .45, 1.85) }); setAction('Scaling furniture') }
              opennessRef.current = signal.value
            } else if (signal.kind === 'rotate' && objectStateRef.current !== 'locked' && signal.value !== undefined) {
              updateTransform({ rotation: transformRef.current.rotation + signal.value * 1.8 }); setAction('Rotating furniture')
            } else if (signal.kind === 'neutral' && objectStateRef.current !== 'locked') { setAction('Hand detected · move with touch') }
            previousAngleRef.current = Math.atan2(result.landmarks[9].y - result.landmarks[0].y, result.landmarks[9].x - result.landmarks[0].x)
            if (['place', 'lock', 'unlock'].includes(signal.kind)) {
              const held = heldGestureRef.current
              if (held.kind !== signal.kind) heldGestureRef.current = { kind: signal.kind, started: now, triggered: false }
              else if (!held.triggered && now - held.started > 650) {
                held.triggered = true
                if (signal.kind === 'place' && objectStateRef.current === 'adjusting') setStateMessage('placed', 'Furniture placed')
                if (signal.kind === 'lock' && objectStateRef.current !== 'locked') setStateMessage('locked', 'Position locked')
                if (signal.kind === 'unlock' && objectStateRef.current === 'locked') setStateMessage('placed', 'Position unlocked')
              }
            } else heldGestureRef.current = { kind: 'neutral', started: now, triggered: false }
          }
        }
        frameRef.current = requestAnimationFrame(loop)
      }
      frameRef.current = requestAnimationFrame(loop)
    } catch { setTracking('error'); setAction('Gesture tracking unavailable'); setDetail('The camera preview still works. Check your connection and browser support before retrying hand tracking.') }
  }, [drawLandmarks, setStateMessage, updateTransform])

  useEffect(() => {
    if (cameraState !== 'ready' || !streamRef.current) return
    let cancelled = false
    const initialiseVideo = async () => {
      const video = videoRef.current
      if (!video) { failCamera('video element lookup', new DOMException('The preview video element was not mounted after the camera stream was acquired.', 'InvalidStateError')); return }
      try {
        video.srcObject = streamRef.current
      } catch (error) { failCamera('stream assignment', error); return }
      try {
        await waitForVideoMetadata(video)
      } catch (error) { if (!cancelled) failCamera('video metadata', error); return }
      try {
        await video.play()
      } catch (error) { if (!cancelled) failCamera('video.play()', error); return }
      if (!cancelled) { setDetail('Live camera preview. Use touch controls at any time; hand tracking starts automatically.'); void startTracking() }
    }
    void initialiseVideo()
    return () => { cancelled = true }
  }, [cameraState, failCamera, startTracking])

  const startCamera = async () => {
    stopResources()
    setCameraDiagnostic('')
    if (!navigator.mediaDevices?.getUserMedia) { setCameraState('unavailable'); setCameraDiagnostic('Stage: getUserMedia · [UnsupportedError] navigator.mediaDevices.getUserMedia is unavailable in this browser.'); return }
    setCameraState('loading'); setDetail('Requesting camera access. COSY does not store camera footage.')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } } })
      streamRef.current = stream
      const videoTrack = stream.getVideoTracks()[0]
      if (!videoTrack || videoTrack.readyState !== 'live') throw new DOMException('getUserMedia returned without a live video track.', 'NotReadableError')
      setCameraState('ready')
    } catch (error) {
      failCamera('getUserMedia', error)
    }
  }

  const exit = () => { stopResources(); onExit() }
  const locked = objectState === 'locked'
  const beginDrag = (event: PointerEvent<HTMLDivElement>) => { if (!locked) { dragPointRef.current = { x: event.clientX, y: event.clientY }; event.currentTarget.setPointerCapture(event.pointerId) } }
  const moveDrag = (event: PointerEvent<HTMLDivElement>) => { const previous = dragPointRef.current; if (!previous || locked) return; const x = clamp(transformRef.current.x + (event.clientX - previous.x) / 220, -1.15, 1.15); const y = clamp(transformRef.current.y - (event.clientY - previous.y) / 220, -.9, .75); dragPointRef.current = { x: event.clientX, y: event.clientY }; updateTransform({ x, y }); setAction('Moving furniture') }
  if (cameraState !== 'ready') return <section className="camera-permission-page"><button className="placement-back" type="button" onClick={exit}><ArrowLeft size={22} />Back to Projects</button><div className="permission-card"><span className="permission-icon">{cameraState === 'loading' ? <SpinnerGap size={42} className="spin" /> : cameraState === 'denied' || cameraState === 'error' || cameraState === 'unavailable' ? <WarningCircle size={42} /> : <Camera size={42} />}</span><p className="screen-eyebrow">Camera-assisted preview</p><h1>{cameraState === 'permission' ? 'Camera access required' : cameraState === 'loading' ? 'Starting camera' : 'Camera unavailable'}</h1><p>{detail}</p>{cameraDiagnostic && <p className="camera-diagnostic" role="status">Diagnostic: {cameraDiagnostic}</p>}<div className="permission-actions"><button className="placement-primary" type="button" onClick={startCamera} disabled={cameraState === 'loading'}>{cameraState === 'permission' ? 'Enable camera' : 'Retry camera'}</button><button className="placement-secondary" type="button" onClick={exit}>Not now</button></div><small>Local development works on localhost. A deployed COSY site requires HTTPS for camera access.</small></div></section>

  return <section className="placement-page" aria-label="Camera-assisted furniture placement"><video ref={videoRef} className="camera-preview" playsInline muted /><canvas ref={landmarksCanvasRef} className="landmarks-overlay" aria-hidden="true" /><ChairCanvas transform={transform} /><div className="drag-surface" onPointerDown={beginDrag} onPointerMove={moveDrag} onPointerUp={() => { dragPointRef.current = null }} onPointerCancel={() => { dragPointRef.current = null }} aria-label="Drag to move furniture" /><header className="placement-header"><button className="icon-circle" type="button" onClick={exit} aria-label="Exit placement"><ArrowLeft size={23} /></button><div><p>Live experience</p><h1>Camera preview</h1></div><span className="preview-label">Not spatial AR</span></header><div className={`gesture-status gesture-status--${tracking}`}><HandPalm size={19} /><div><small>Gesture mode</small><strong>{tracking === 'initialising' ? 'Tracking initialising' : tracking === 'no-hand' ? 'Hand not detected' : tracking === 'error' ? 'Tracking unavailable' : action}</strong></div></div><p className="placement-detail">{detail}</p><div className="placement-controls" aria-label="Furniture touch controls"><button type="button" onClick={() => updateTransform({ scale: clamp(transform.scale - .1, .45, 1.85) })} disabled={locked} aria-label="Reduce chair size"><Minus size={20} /></button><button type="button" onClick={() => updateTransform({ rotation: transform.rotation - .2 })} disabled={locked} aria-label="Rotate chair left"><ArrowsClockwise size={20} /></button><button className="control-main" type="button" disabled={locked} onClick={() => setStateMessage(objectState === 'adjusting' ? 'placed' : 'adjusting', objectState === 'adjusting' ? 'Furniture placed' : 'Furniture adjustable')}><ArrowsOutCardinal size={21} />{objectState === 'adjusting' ? 'Place' : 'Adjust'}</button><button type="button" onClick={() => updateTransform({ rotation: transform.rotation + .2 })} disabled={locked} aria-label="Rotate chair right"><ArrowsClockwise size={20} className="flip-icon" /></button><button type="button" onClick={() => updateTransform({ scale: clamp(transform.scale + .1, .45, 1.85) })} disabled={locked} aria-label="Increase chair size"><Plus size={20} /></button></div><button className={`lock-control${locked ? ' lock-control--active' : ''}`} type="button" onClick={() => setStateMessage(locked ? 'placed' : 'locked', locked ? 'Position unlocked' : 'Position locked')}>{locked ? <LockOpen size={19} /> : <Lock size={19} />}{locked ? 'Unlock furniture' : 'Lock furniture'}</button></section>
}
