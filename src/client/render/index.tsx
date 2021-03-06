import ReactDOM from '@hot-loader/react-dom'
import { createBrowserHistory } from 'history'

import createStore from 'client/store/index'
import { parseDomInitState } from 'client/helpers/index'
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

export const getHistory = () => history
