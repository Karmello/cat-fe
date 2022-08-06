import { configureStore, Store } from '@reduxjs/toolkit'
import thunk from 'redux-thunk'
import { createLogger } from 'redux-logger'

import { AppEnv } from 'atw-shared/utils'
import reducer from 'client/store/reducers'
import { APP_NAME, State } from 'client/utils'

import getInitialState from './getInitialState'

let store: Store<State>

export default (state: State): Store<State> => {
  const preloadedState = getInitialState(state)
  const { NODE_ENV, APP_ENV } = preloadedState.environment

  const useDebugTools = NODE_ENV !== AppEnv.Test && APP_ENV !== AppEnv.Prod

  const middleware = [thunk]
  if (useDebugTools) {
    middleware.push(createLogger({ collapsed: true }))
  }

  store = configureStore({
    reducer,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({ serializableCheck: false }).concat(...middleware),
    devTools: useDebugTools && {
      name: `${APP_NAME} - ${APP_ENV}`,
    },
    preloadedState,
  }) as Store<State>

  return store
}

export const getStore = (): Store<State> => store
