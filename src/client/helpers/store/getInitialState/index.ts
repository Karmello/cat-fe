import { T_Store } from 'utils/index'

const { NODE_ENV, REACT_APP_ENV, PUBLIC_URL } = process.env

export default (state: T_Store) => ({
  environment: {
    NODE_ENV,
    REACT_APP_ENV,
    PUBLIC_URL,
    ...state.environment,
  },
  configuration: {
    ...state.configuration,
  },
  form: {},
})
