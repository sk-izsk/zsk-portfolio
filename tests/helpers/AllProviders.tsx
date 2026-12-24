import { localizeConfig } from '@localization/localize'
import { getPortfolioQuery } from '@services/api'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { portfolioData } from '@tests/helpers/portfolioData'
import type { PropsWithChildren } from 'react'
import React, { useState } from 'react'
import { MemoryRouter } from 'react-router'
import { LocalizeProvider } from 'zsk-react-i18n'

const createTestQueryClient = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: Infinity } },
  })

  queryClient.setQueryData(getPortfolioQuery('en').queryKey, portfolioData.en)
  queryClient.setQueryData(getPortfolioQuery('fr').queryKey, portfolioData.fr)

  return queryClient
}

interface AllProvidersProps extends PropsWithChildren {
  path?: string
}

// Router, portfolio data and texts, for components and screens that need all of them.
export const AllProviders: React.FC<AllProvidersProps> = ({ children, path = '/' }) => {
  const [queryClient] = useState(createTestQueryClient)

  return (
    <QueryClientProvider client={queryClient}>
      <LocalizeProvider config={localizeConfig}>
        <MemoryRouter initialEntries={[path]}>{children}</MemoryRouter>
      </LocalizeProvider>
    </QueryClientProvider>
  )
}
