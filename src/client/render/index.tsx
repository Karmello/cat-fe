import ReactDOM from 'react-dom'

import { getHistory } from 'client/pages'
import createStore from 'client/store'
import { parseDomInitState } from 'client/helpers'
import getRootComponent from './getRootComponent'

export default () => {
  //
  const rootElement = document.getElementById('root')
  const initialState = parseDomInitState()
  const history = getHistory()
  let store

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
