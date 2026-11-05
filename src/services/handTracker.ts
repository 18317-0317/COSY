
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision'
import type { Landmark } from './gestureMath'

export type TrackedHand = {
  landmarks: Landmark[]
  confidence: number
}

export type HandTrackingResult = {
  hands: TrackedHand[]
  landmarks?: Landmark[]
  confidence: number
}

export class HandTracker {
  private landmarker: HandLandmarker | null = null

  async initialise(): Promise<void> {
    const vision = await FilesetResolver.forVisionTasks(
      'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.1.0/wasm',
    )

    this.landmarker = await HandLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/latest/hand_landmarker.task',
        delegate: 'GPU',
      },
      runningMode: 'VIDEO',
      numHands: 2,
      minHandDetectionConfidence: 0.65,
      minHandPresenceConfidence: 0.65,
      minTrackingConfidence: 0.65,
    })
  }

  detect(video: HTMLVideoElement): HandTrackingResult {
    if (
      !this.landmarker ||
      video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA
    ) {
      return {
        hands: [],
        confidence: 0,
      }
    }

    const result = this.landmarker.detectForVideo(
      video,
      performance.now(),
    )

    const hands: TrackedHand[] = result.landmarks.map((landmarks) => ({
      landmarks: landmarks as Landmark[],
      // MediaPipe's HandLandmarker result does not expose a single
      // per-hand confidence value through result.landmarks.
      // This indicates detection presence, not calibrated confidence.
      confidence: 1,
    }))

    return {
      hands,
      // Keep this property for compatibility with the current screen.
      // The next step will update the screen to use hands directly.
      landmarks: hands[0]?.landmarks,
      confidence: hands.length > 0 ? 1 : 0,
    }
  }

  close(): void {
    this.landmarker?.close()
    this.landmarker = null
  }
}
