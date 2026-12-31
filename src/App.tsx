import { AppWrapper } from '@components/AppWrapper'
import { AppRoutes } from '@routes/AppRoutes'
import type { QueryClient } from '@tanstack/react-query'

interface AppProps {
  queryClient: QueryClient
}

// The router and the data come from outside: main.tsx runs in the browser and entry-server.tsx
// writes the pages when the site is built.
const App = ({ queryClient }: AppProps) => (
  <AppWrapper queryClient={queryClient}>
    <AppRoutes />
  </AppWrapper>
)

export default App
