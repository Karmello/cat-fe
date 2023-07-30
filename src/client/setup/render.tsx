import ReactDOM from 'react-dom'
import { Store } from 'redux'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'

import { DEFAULT_THEME, State } from 'client/utils'
import createStore from 'client/store'
import { App } from 'client/components'

const parseDomInitState = (): State | null => {
  const initialStateElement = document.getElementById('initialState')
  if (!initialStateElement) return null
  return JSON.parse(decodeURIComponent(initialStateElement.innerHTML))
}

export default () => {
  const html = document.querySelector('html')
  html.dataset.theme = window.localStorage.getItem('THEME') || DEFAULT_THEME

  const rootElement = document.getElementById('root')
  const initialState = parseDomInitState()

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
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>,
    rootElement
  )
}
