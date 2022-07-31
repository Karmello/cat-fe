import { combineReducers } from 'redux'

import api from './api.reducer'
import app from './app.reducer'
import configuration from './configuration.reducer'
import environment from './environment.reducer'
import modal from './modal.reducer'
import form from './form.reducer'
import page from './page.reducer'

export default combineReducers({
  environment,
  configuration,
  api,
  app,
  modal,
  form,
  page,
})
