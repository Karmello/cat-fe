import { combineReducers } from 'redux'

import configuration from './reducers/configuration'
import environment from './reducers/environment'
import modal from './reducers/modal'

export default combineReducers({
  environment,
  configuration,
  modal,
})
