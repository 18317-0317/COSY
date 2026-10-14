export type Landmark = { x: number; y: number; z: number }
export type GestureSignal = { kind: 'scale' | 'rotate' | 'place' | 'lock' | 'unlock' | 'neutral'; value?: number; confidence: number }

const distance = (a: Landmark, b: Landmark) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
const average = (values: number[]) => values.reduce((total, value) => total + value, 0) / values.length

export function getHandMetrics(points: Landmark[]) {
  const palm = Math.max(distance(points[0], points[9]), 0.001)
  const openness = average([4, 8, 12, 16, 20].map((tip) => distance(points[0], points[tip]) / palm))
  const fingerExtension = average([8, 12, 16, 20].map((tip, index) => distance(points[0], points[tip]) / Math.max(distance(points[0], points[[5, 9, 13, 17][index]]), 0.001)))
  const angle = Math.atan2(points[9].y - points[0].y, points[9].x - points[0].x)
  const folded = [8, 12, 16, 20].every((tip) => distance(points[0], points[tip]) < palm * 1.35)
  const thumbUp = folded && points[4].y < points[0].y - palm * .55
  const thumbDown = folded && points[4].y > points[0].y + palm * .55
  return { openness, fingerExtension, angle, folded, thumbUp, thumbDown }
}

export function detectGesture(points: Landmark[], previousAngle?: number): GestureSignal {
  const metrics = getHandMetrics(points)
  if (metrics.thumbUp) return { kind: 'lock', confidence: .9 }
  if (metrics.thumbDown) return { kind: 'unlock', confidence: .9 }
  if (metrics.folded) return { kind: 'place', confidence: .85 }
  const rotationChange = previousAngle === undefined ? 0 : Math.atan2(Math.sin(metrics.angle - previousAngle), Math.cos(metrics.angle - previousAngle))
  if (metrics.fingerExtension > 1.62 && Math.abs(rotationChange) > .045) return { kind: 'rotate', value: rotationChange, confidence: .72 }
  if (metrics.fingerExtension > 1.48) return { kind: 'scale', value: metrics.openness, confidence: .7 }
  return { kind: 'neutral', confidence: .4 }
}
