import { T_Store, PageKey } from 'utils/index'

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
  app: {
    currentPageKey: PageKey.RootPage,
    isLoading: false,
  },
  form: {},
  remoteData: {
    question: undefined,
  },
})
