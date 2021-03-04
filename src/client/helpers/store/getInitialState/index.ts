import { Filter, SortBy } from 'shared/utils/index'
import { TStore, PageKey, FormName, ModalName } from 'utils/index'

export default (state: TStore) => {
  //
  const { configuration } = state
  let environment

  if (configuration && configuration.serverSideRendered) {
    environment = state.environment
  } else {
    environment = {
      NODE_ENV: process.env.NODE_ENV,
      REACT_APP_ENV: process.env.REACT_APP_ENV,
      PUBLIC_URL: process.env.PUBLIC_URL,
      API_PATH: process.env.API_PATH,
      API_URL: process.env.API_URL,
      AWS_BUCKET_URL: process.env.AWS_BUCKET_URL,
      AWS_BUCKET_NAME: process.env.AWS_BUCKET_NAME,
      AWS_REGION: process.env.AWS_REGION,
      AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
      AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
    }
  }

  return {
    environment,
    configuration: {
      ...state.configuration,
    },
    app: {
      isLoading: false,
      isMakingRequest: false,
      currentPageKey: PageKey.RootPage,
      snackBar: {
        type: null,
        msg: '',
      },
      error: null,
    },
    modal: {
      [ModalName.QuestionModal]: {
        open: false,
        questionId: null,
      },
      [ModalName.DeleteQuestionModal]: {
        open: false,
      },
      [ModalName.ReportQuestionModal]: {
        open: false,
      },
      [ModalName.NoAccessModal]: {
        open: false,
      },
    },
    form: {
      [FormName.BrowseQuestionsForm]: {
        userFilter: null,
        filter: Filter.All,
        sortBy: SortBy.DateCreated,
        keywords: '',
        keywordsMode: Filter.All,
      },
    },
    remoteData: {
      user: null,
      profileData: null,
      newQuestion: null,
      questions: {
        data: [],
        count: 0,
      },
      stats: {
        count: {
          users: 0,
          questions: 0,
          answers: 0,
          females: 0,
          males: 0,
        },
      },
    },
  }
}
