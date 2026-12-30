import { createThemeContract } from '@vanilla-extract/css'

const kind = { background: null, text: null }

export const vars = createThemeContract({
  color: {
    // The page and what is written straight onto it.
    ground: null,
    ink: null,
    onInk: null,
    // Blocks, windows and fields that lie on the page.
    paper: null,
    text: null,
    soft: null,
    hot: null,
    onHot: null,
    line: null,
    shadow: null,
    // The box the working demos sit in.
    rig: null,
    onRig: null,
    tint: null,
    deep: null,
    flash: null,
    ring: null,
  },
  // One colour per kind of project or post.
  kind: { plain: kind, 0: kind, 1: kind, 2: kind, 3: kind, 4: kind },
  font: {
    body: null,
    // For real code only, such as a code block in an answer from Ask AI.
    code: null,
    display: null,
    weight: null,
    tracking: null,
    scale: null,
    leading: null,
  },
})

// For the parts that change shape between the looks, not only colour.
export const inFabric = '[data-look="fabric"] &'
export const inPaper = '[data-look="paper"] &'
