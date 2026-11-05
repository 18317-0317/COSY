
export type Landmark = {
  x: number
  y: number
  z: number
}

export type GestureKind =
  | 'open'
  | 'fist'
  | 'thumb-up'
  | 'thumb-down'
  | 'neutral'

export type GestureSignal = {
  kind: GestureKind
  openness: number
  angle: number
  confidence: number
}

const distance = (a: Landmark, b: Landmark): number =>
  Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)

const average = (values: number[]): number =>
  values.reduce((total, value) => total + value, 0) / values.length

const isFingerExtended = (
  points: Landmark[],
  tip: number,
  pip: number,
  mcp: number,
): boolean => {
  const wrist = points[0]
  const tipDistance = distance(wrist, points[tip])
  const pipDistance = distance(wrist, points[pip])
  const mcpDistance = distance(wrist, points[mcp])

  return tipDistance > pipDistance * 1.08 &&
    tipDistance > mcpDistance * 1.45
}

export function getHandMetrics(points: Landmark[]) {
  if (points.length < 21) {
    return {
      openness: 0,
      fingerExtension: 0,
      angle: 0,
      extendedFingers: 0,
      thumbExtended: false,
      folded: false,
      openPalm: false,
      thumbUp: false,
      thumbDown: false,
    }
  }

  const wrist = points[0]
  const middleMcp = points[9]
  const palmSize = Math.max(distance(wrist, middleMcp), 0.001)

  const fingerTips = [4, 8, 12, 16, 20]

  const openness = average(
    fingerTips.map((tip) => distance(wrist, points[tip]) / palmSize),
  )

  const fingers = [
    isFingerExtended(points, 8, 6, 5),
    isFingerExtended(points, 12, 10, 9),
    isFingerExtended(points, 16, 14, 13),
    isFingerExtended(points, 20, 18, 17),
  ]

  const extendedFingers = fingers.filter(Boolean).length

  const thumbExtended =
    distance(points[4], points[2]) >
    distance(points[3], points[2]) * 1.12

  const folded = extendedFingers === 0 && !thumbExtended

  const openPalm = extendedFingers >= 3 && openness > 1.45

  // A thumb gesture requires the four fingers to be folded.
  // Vertical direction is based on image coordinates:
  // smaller y means higher on the image.
  const fourFingersFolded = extendedFingers === 0

  const thumbUp =
    fourFingersFolded &&
    thumbExtended &&
    points[4].y < wrist.y - palmSize * 0.35

  const thumbDown =
    fourFingersFolded &&
    thumbExtended &&
    points[4].y > wrist.y + palmSize * 0.35

  const angle = Math.atan2(
    middleMcp.y - wrist.y,
    middleMcp.x - wrist.x,
  )

  return {
    openness,
    fingerExtension: extendedFingers,
    angle,
    extendedFingers,
    thumbExtended,
    folded,
    openPalm,
    thumbUp,
    thumbDown,
  }
}

export function detectGesture(points: Landmark[]): GestureSignal {
  const metrics = getHandMetrics(points)

  if (points.length < 21) {
    return {
      kind: 'neutral',
      openness: 0,
      angle: 0,
      confidence: 0,
    }
  }

  if (metrics.thumbUp) {
    return {
      kind: 'thumb-up',
      openness: metrics.openness,
      angle: metrics.angle,
      confidence: 0.85,
    }
  }

  if (metrics.thumbDown) {
    return {
      kind: 'thumb-down',
      openness: metrics.openness,
      angle: metrics.angle,
      confidence: 0.85,
    }
  }

  if (metrics.folded) {
    return {
      kind: 'fist',
      openness: metrics.openness,
      angle: metrics.angle,
      confidence: 0.8,
    }
  }

  if (metrics.openPalm) {
    return {
      kind: 'open',
      openness: metrics.openness,
      angle: metrics.angle,
      confidence: 0.8,
    }
  }

  return {
    kind: 'neutral',
    openness: metrics.openness,
    angle: metrics.angle,
    confidence: 0.4,
  }
}
