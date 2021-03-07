import { Filter, SortBy } from 'shared/utils/index'
import { TStore, PageKey, FormName, ModalName } from 'utils/index'
import { getEnv } from 'client/helpers/index'

export default (state: TStore) => {
  //
  const { configuration } = state
  let environment

  if (configuration && configuration.serverSideRendered) {
    environment = state.environment
  } else {
    environment = getEnv()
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
