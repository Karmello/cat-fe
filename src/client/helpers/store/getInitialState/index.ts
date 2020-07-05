import { TStore, PageKey } from 'utils/index'

const {
  NODE_ENV,
  REACT_APP_ENV,
  PUBLIC_URL,
  API_URL,
  S3_URL,
  AWS_REGION,
  AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY,
} = process.env

export default (state: TStore) => ({
  environment: {
    NODE_ENV,
    REACT_APP_ENV,
    PUBLIC_URL,
    API_URL,
    S3_URL,
    AWS_REGION,
    AWS_ACCESS_KEY_ID,
    AWS_SECRET_ACCESS_KEY,
    ...state.environment,
  },
  configuration: {
    ...state.configuration,
  },
  app: {
    currentPageKey: PageKey.RootPage,
    isLoading: false,
    appModalQuestionId: null,
    showNoAccessModal: false,
    snackBar: {
      type: null,
      msg: '',
    },
  },
  form: {},
  remoteData: {
    user: null,
    profileUser: null,
    freshQuestion: null,
    questions: {
      data: [],
      count: 0,
    },
  },
})
