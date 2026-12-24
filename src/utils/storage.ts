// Storage can be blocked, for example in a private window. A choice then lasts for the visit.
export const readStorage = (key: string) => {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export const writeStorage = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Nothing to do: the choice still applies to this visit.
  }
}
