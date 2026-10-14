import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision'
import type { Landmark } from './gestureMath'

export type HandTrackingResult = { landmarks?: Landmark[]; confidence: number }
export class HandTracker {
  private landmarker: HandLandmarker | null = null
  async initialise() {
    const vision = await FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.1.0/wasm')
    this.landmarker = await HandLandmarker.createFromOptions(vision, { baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/latest/hand_landmarker.task', delegate: 'GPU' }, runningMode: 'VIDEO', numHands: 1, minHandDetectionConfidence: .65, minHandPresenceConfidence: .65, minTrackingConfidence: .65 })
  }
  detect(video: HTMLVideoElement): HandTrackingResult {
    if (!this.landmarker || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return { confidence: 0 }
    const result = this.landmarker.detectForVideo(video, performance.now())
    const landmarks = result.landmarks[0] as Landmark[] | undefined
    return { landmarks, confidence: landmarks ? .8 : 0 }
  }
  close() { this.landmarker?.close(); this.landmarker = null }
}
