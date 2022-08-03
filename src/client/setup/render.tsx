import ReactDOM from '@hot-loader/react-dom'
import { Store } from 'redux'

import { createBrowserHistory, History } from 'history'

import { State } from 'client/utils'
import createStore from 'client/store'
import { parseDomInitState, getRootComponent } from 'client/helpers'

let history: History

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

  ReactDOM.render(getRootComponent(history, store), rootElement)
}

export const getHistory = (): History => history

export const setHistory = (newHistory: History) => {
  history = newHistory
}
