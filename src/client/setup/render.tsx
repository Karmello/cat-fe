import ReactDOM from 'react-dom'
import { Store } from 'redux'
import { Provider } from 'react-redux'
import { Router, useLocation } from 'react-router-dom'
import { createBrowserHistory } from 'history'

import { State } from 'client/utils'
import createStore from 'client/store'
import { App } from 'client/components'

const parseDomInitState = (): State | null => {
  const initialStateElement = document.getElementById('initialState')
  if (!initialStateElement) return null
  return JSON.parse(decodeURIComponent(initialStateElement.innerHTML))
}

export default () => {
  const rootElement = document.getElementById('root')
  const initialState = parseDomInitState()
  const history = createBrowserHistory()
  const location = useLocation()

  let store: Store<State>

  // SSR on
  if (initialState) {
    store = createStore(initialState)
  } else {
    // SSR off
    store = createStore({
      configuration: {
        serverSideRendered: false,
      },
      environment: {
        API_PATH: process.env.API_PATH,
      },
    } as State)
  }

  ReactDOM.render(
    <Provider store={store}>
      <Router navigator={history} location={location}>
        <App />
      </Router>
    </Provider>,
    rootElement
  )
}
