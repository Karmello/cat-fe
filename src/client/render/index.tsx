import ReactDOM from 'react-dom'
import { createBrowserHistory } from 'history'

import createStore from 'client/store'
import { parseDomInitState } from 'client/helpers'
import getRootComponent from './getRootComponent'

let history

export default () => {
  //
  const rootElement = document.getElementById('root')
  const initialState = parseDomInitState()

  let store

  if (!history) history = createBrowserHistory()

  // SSR on
  if (initialState) {
    store = createStore(initialState)
    ReactDOM.render(getRootComponent(history, store), rootElement)
  } else {
    // SSR off
    store = createStore({
      configuration: {
        serverSideRendered: false,
      },
    })
    ReactDOM.render(getRootComponent(history, store), rootElement)
  }
}

export const getHistory = () => history
