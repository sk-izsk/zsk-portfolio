type ReactGa = typeof import('react-ga4').default

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined

let analytics: Promise<ReactGa> | undefined

// Loaded on first use, so the library never competes with the page for the first paint.
const getAnalytics = () => {
  analytics ??= import('react-ga4').then(({ default: reactGa }) => {
    reactGa.initialize(measurementId ?? '')
    return reactGa
  })

  return analytics
}

const withAnalytics = (report: (reactGa: ReactGa) => void) => {
  if (!measurementId) {
    return
  }

  // An ad blocker can stop the library from loading, which must not show up as an error.
  void getAnalytics().then(report, () => undefined)
}

export const trackPageView = (page: string) =>
  withAnalytics((reactGa) => reactGa.send({ hitType: 'pageview', page }))

export const trackGaEvent = (category: string, action: string, label?: string) =>
  withAnalytics((reactGa) => reactGa.event({ category, action, label }))
