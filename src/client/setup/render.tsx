import ReactDOM from 'react-dom'
import { Store } from 'redux'
import { Provider } from 'react-redux'
import { Router } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import { createBrowserHistory, History } from 'history'

import { AppMsgCode } from 'atw-shared/utils'
import { State } from 'client/utils'
import createStore from 'client/store'
import { App } from 'client/components'
import { useSnackBar } from 'client/hooks'
import { setLoggedOut } from 'client/hooks/useStoreData/useStoreData'

let history: History
let queryClient: QueryClient

const parseDomInitState = (): State | null => {
  const initialStateElement = document.getElementById('initialState')
  if (!initialStateElement) return null
  return JSON.parse(decodeURIComponent(initialStateElement.innerHTML))
}

const globalErrors = [
  AppMsgCode.AuthenticationFailed,
  AppMsgCode.NoCredentialsProvided,
  AppMsgCode.NoSuchUser,
  AppMsgCode.EmailNotConfirmed,
  AppMsgCode.NotFullAccount,
  AppMsgCode.IllegalAction,
]

const handleError = err => {
  const { displaySnackBar } = useSnackBar()
  if (err?.msg && globalErrors.includes(err.msg.code)) {
    setLoggedOut()
    history.push('/auth')
    displaySnackBar(err.msg.type, err.msg.text)
  }
}

export default () => {
  const rootElement = document.getElementById('root')
  const initialState = parseDomInitState()

  let store: Store<State>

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
    })
  }

  queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: false,
        onError: handleError,
      },
      mutations: {
        retry: false,
        onError: handleError,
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
