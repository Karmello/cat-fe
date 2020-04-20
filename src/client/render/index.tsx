import ReactDOM from 'react-dom'
import { createBrowserHistory } from 'history'

import createStore from 'client/store'
import { parseDomInitState } from 'client/helpers'
import getRootComponent from './getRootComponent'

export default () => {
  //
  const rootElement = document.getElementById('root')
  const initialState = parseDomInitState()

  let history
  let store

  // SSR on
  if (initialState) {
    store = createStore(initialState)
    ReactDOM.render(getRootComponent(history, store), rootElement)
  } else {
    // SSR off
    history = createBrowserHistory()
    store = createStore({
      configuration: {
        serverSideRendered: false,
      },
    })
    ReactDOM.render(getRootComponent(history, store), rootElement)
  }
}
