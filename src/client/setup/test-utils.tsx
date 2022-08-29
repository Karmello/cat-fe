import React, { FC, ReactElement } from 'react'
import { Provider } from 'react-redux'
import { Router } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { createBrowserHistory } from 'history'
import { render, RenderOptions } from '@testing-library/react'

import createStore from 'client/store'
import { setHistory } from 'client/setup/render'
import { CurrentQuestionProvider, BrowseQuestionsProvider } from 'client/hooks'

const AllTheProviders: FC<{ children: React.ReactNode }> = ({ children }) => {
  const store = createStore({})
  const history = createBrowserHistory()
  const queryClient = new QueryClient()

  setHistory(history)

  return (
    <Provider store={store}>
      <Router history={history}>
        <QueryClientProvider client={queryClient}>
          <BrowseQuestionsProvider>
            <CurrentQuestionProvider>{children}</CurrentQuestionProvider>
          </BrowseQuestionsProvider>
        </QueryClientProvider>
      </Router>
    </Provider>
  )
}

const customRender = (ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) => {
  return render(ui, { wrapper: AllTheProviders, ...options })
}

export * from '@testing-library/react'
export { customRender as render }
