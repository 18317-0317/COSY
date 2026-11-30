import { createUISFX } from 'uisfx'

// Create one shared COSY sound player.
export const cosySounds = createUISFX({
    pack: 'zen',
    volume: 0.35,
    enabled: true,
})

// Reusable sound controls.
export function playSound(
    cue: Parameters<typeof cosySounds.play>[0],
    options?: Parameters<typeof cosySounds.play>[1],
) {
    cosySounds.play(cue, options)
}

export function setSoundVolume(volume: number) {
    cosySounds.setVolume(
        Math.max(0, Math.min(1, volume)),
    )
}

export function setSoundEnabled(enabled: boolean) {
    cosySounds.setEnabled(enabled)
}

export function setSoundPack(
    pack: Parameters<typeof cosySounds.setPack>[0],
) {
    cosySounds.setPack(pack)
}
