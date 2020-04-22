import { T_Store, PageKey } from 'utils/index'
import pageConfig from 'client/pages/index'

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
  navigation: {
    currentPage: pageConfig[PageKey.RootPage],
  },
  form: {},
})
