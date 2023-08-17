import { combineReducers } from 'redux'

import configuration from './reducers/configuration'
import environment from './reducers/environment'

export default combineReducers({
  environment,
  configuration,
})
