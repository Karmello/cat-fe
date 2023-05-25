import React, { FC, ReactElement } from 'react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { render, RenderOptions } from '@testing-library/react'

import { State } from 'client/utils'
import createStore from 'client/store'

const AllTheProviders: FC<{ children: React.ReactNode }> = ({ children }) => {
  const store = createStore({} as State)
  const queryClient = new QueryClient()

  return (
    <Provider store={store}>
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </MemoryRouter>
    </Provider>
  )
}

const customRender = (ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) => {
  return render(ui, { wrapper: AllTheProviders, ...options })
}

export * from '@testing-library/react'
export { customRender as render }
