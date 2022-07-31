import { configureStore } from '@reduxjs/toolkit'
import thunk from 'redux-thunk'
import { createLogger } from 'redux-logger'

import { AppEnv } from 'atw-shared/utils'
import reducer from 'client/store/reducers'
import { getInitialState } from 'client/helpers'
import { APP_NAME, TStore } from 'client/utils'

let store

export default (state: TStore) => {
  const preloadedState = getInitialState(state)
  const { NODE_ENV, APP_ENV } = preloadedState.environment

  const showDevTools = NODE_ENV !== AppEnv.Test && APP_ENV !== AppEnv.Prod

  store = configureStore({
    reducer,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({ serializableCheck: false }).concat(
        thunk,
        createLogger({ collapsed: true })
      ),
    devTools: showDevTools && {
      name: `${APP_NAME} - ${APP_ENV}`,
    },
    preloadedState,
  })

  return store
}

export const getStore = () => store
