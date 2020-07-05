import ReactDOM from 'react-dom'
import { createBrowserHistory } from 'history'

import { Env } from 'shared/utils/index'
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
  } else {
    // SSR off
    store = createStore({
      configuration: {
        serverSideRendered: false,
      },
    })
  }

  if (!initialState || initialState.environment.REACT_APP_ENV === Env.Local) {
    window.addEventListener(
      'load',
      () => (document.getElementById('App').style.visibility = 'visible')
    )
  }

  ReactDOM.render(getRootComponent(history, store), rootElement)
}

export const getHistory = () => history
