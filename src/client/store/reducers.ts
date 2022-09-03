import { combineReducers } from 'redux'

import api from './reducers/api'
import app from './reducers/app'
import configuration from './reducers/configuration'
import environment from './reducers/environment'
import modal from './reducers/modal'
import form from './reducers/form'
import page from './reducers/page'

export default combineReducers({
  environment,
  configuration,
  api,
  app,
  modal,
  form,
  page,
})
