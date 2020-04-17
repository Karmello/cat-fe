import { combineReducers } from 'redux'
import { reducer as formReducer } from 'redux-form'

import environment from './environment'
import configuration from './configuration'

export default combineReducers({
  environment,
  configuration,
  form: formReducer,
})
