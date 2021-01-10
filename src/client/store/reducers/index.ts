import { combineReducers } from 'redux'

import app from './app/index'
import configuration from './configuration/index'
import environment from './environment/index'
import modal from './modal/index'
import form from './form/index'
import remoteData from './remoteData/index'

export default combineReducers({
  environment,
  configuration,
  app,
  modal,
  form,
  remoteData,
})
