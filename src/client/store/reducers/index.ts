import { combineReducers } from 'redux'
import { reducer as formReducer } from 'redux-form'

import environment from './environment'
import configuration from './configuration'
import app from './app'
import remoteData from './remoteData'

export default combineReducers({
  environment,
  configuration,
  app,
  form: formReducer,
  remoteData,
})
