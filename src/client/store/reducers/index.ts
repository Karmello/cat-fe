import { combineReducers } from 'redux'
import { reducer as formReducer } from 'redux-form'

import environment from './environment'
import configuration from './configuration'
import navigation from './navigation'

export default combineReducers({
  environment,
  configuration,
  navigation,
  form: formReducer,
})
