import { combineReducers } from 'redux'

import app from './app.reducer'
import configuration from './configuration.reducer'
import environment from './environment.reducer'
import modal from './modal.reducer'
import form from './form.reducer'
import remoteData from './remoteData.reducer'

export default combineReducers({
  environment,
  configuration,
  app,
  modal,
  form,
  remoteData,
})
