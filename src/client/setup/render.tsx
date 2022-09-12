import ReactDOM from 'react-dom'
import { Store } from 'redux'
import { Provider } from 'react-redux'
import { Router } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import { createBrowserHistory, History } from 'history'

import { AppMsgCode, X_AUTH_TOKEN } from 'atw-shared/utils'
import { State } from 'client/utils'
import createStore from 'client/store'
import { App } from 'client/components'
import { useLocalStorage, useSnackBar, useStoreData } from 'client/hooks'

let store: Store<State>
let history: History
let queryClient: QueryClient

const parseDomInitState = (): State | null => {
  const initialStateElement = document.getElementById('initialState')
  if (!initialStateElement) return null
  return JSON.parse(decodeURIComponent(initialStateElement.innerHTML))
}

const onSettled = (data, err) => {
  const { displaySnackBar } = useSnackBar()
  const { getItem, removeItem } = useLocalStorage()
  const { setLoggedOut } = useStoreData()
  const token = getItem(X_AUTH_TOKEN)

  if (token && err?.msg?.code === AppMsgCode.AuthenticationFailed) {
    removeItem(X_AUTH_TOKEN)
    setLoggedOut()
    history.push('/auth')
    displaySnackBar(err.msg)
  }
}

export default () => {
  const rootElement = document.getElementById('root')
  const initialState = parseDomInitState()

  if (!history) history = createBrowserHistory()

  // SSR on
  if (initialState) {
    store = createStore(initialState)
  } else {
    // SSR off
    store = createStore({
      configuration: {
        serverSideRendered: false,
      },
    } as State)
  }

  queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: false,
        onSettled,
      },
      mutations: {
        retry: false,
        onSettled,
      },
    },
  })

  ReactDOM.render(
    <Provider store={store}>
      <Router history={history}>
        <QueryClientProvider client={queryClient}>
          <App />
          <ReactQueryDevtools />
        </QueryClientProvider>
      </Router>
    </Provider>,
    rootElement
  )
}

export const getHistory = (): History => history

export const setHistory = (newHistory: History) => {
  history = newHistory
}

export const getQueryClient = (): QueryClient => queryClient
