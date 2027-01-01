// Storage can be blocked, for example in a private window. Language changes still apply to the visit.
export const writeStorage = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Nothing to do: the choice still applies to this visit.
  }
}
