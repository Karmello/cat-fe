import { combineReducers } from 'redux'
import { reducer as formReducer } from 'redux-form'

import app from './app/index'
import configuration from './configuration/index'
import environment from './environment/index'
import remoteData from './remoteData/index'

export default combineReducers({
  environment,
  configuration,
  app,
  form: formReducer,
  remoteData,
})
