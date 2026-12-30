import { useThemeStore } from '@stores/themeStore'
import { trackGaEvent } from '@utils/analytics'
import { canAnimate } from '@utils/media'
import { growCircleFrom } from '@utils/reveal'
import { type ColourName, themes } from '@utils/theme'
import { flushSync } from 'react-dom'

const DROP: Keyframe[] = [{ clipPath: 'inset(0 0 100%)' }, { clipPath: 'inset(0)' }]

/** On Paper a new colour spreads from the button. On Fabric it drops over the page like a cloth. */
export const useColourSwitch = () => {
  const setColour = useThemeStore((state) => state.setColour)

  return (name: ColourName, button: HTMLButtonElement) => {
    const state = useThemeStore.getState()
    const { look } = themes[name]

    if (state.look === look && state.colours[look] === name) {
      return
    }

    trackGaEvent('Theme', 'colour_click', name)

    if (!canAnimate() || !document.startViewTransition) {
      setColour(name)
      return
    }

    const isNewLook = look !== state.look
    const box = button.getBoundingClientRect()
    // The browser photographs the page before and after, so React has to finish in between.
    const transition = document.startViewTransition(() => flushSync(() => setColour(name)))

    // Changing the look has its own animation, in global.css.ts.
    document.documentElement.toggleAttribute('data-recolour', !isNewLook)
    document.documentElement.dataset.pull = isNewLook && look === 'paper' ? 'back' : ''

    if (!isNewLook) {
      transition.ready
        .then(() =>
          document.documentElement.animate(look === 'fabric' ? DROP : growCircleFrom(box), {
            duration: 520,
            easing: 'cubic-bezier(0.5, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          }),
        )
        // A quicker second click skips the first animation. The colour is set either way.
        .catch(() => undefined)
    }
  }
}
