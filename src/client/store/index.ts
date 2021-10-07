import { createStore, applyMiddleware } from 'redux'
import { composeWithDevTools } from 'redux-devtools-extension'
import thunk from 'redux-thunk'
import { createLogger } from 'redux-logger'

import reducer from 'client/store/reducers'
import { getInitialState } from 'client/helpers'
import { Env } from 'shared/utils/index'
import { APP_NAME, TStore } from 'utils/index'

let store

export default (state: TStore) => {
  const initialState = getInitialState(state)
  const { NODE_ENV, APP_ENV } = initialState.environment

  if (NODE_ENV === Env.Test || [Env.RemotePreProd, Env.RemoteProd].includes(APP_ENV)) {
    store = createStore(reducer, initialState, applyMiddleware(thunk))
  } else {
    //
    const composeEnhancers = composeWithDevTools({ name: APP_NAME })

    if (!initialState.configuration.serverSideRendered) {
      store = createStore(
        reducer,
        initialState,
        composeEnhancers(applyMiddleware(thunk, createLogger({ collapsed: true })))
      )
    } else {
      store = createStore(reducer, initialState, composeEnhancers(applyMiddleware(thunk)))
    }
  }

  return store
}

export const getStore = () => store
