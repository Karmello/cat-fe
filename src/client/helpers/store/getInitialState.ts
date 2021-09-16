import { Filter, SortBy } from 'shared/utils/index'
import { getEnv } from 'client/helpers/index'

import { TStore, PageKey, FormName, ModalName, AccountStatus } from 'utils/index'

export const formDefaultState = {
  [FormName.BrowseQuestionsForm]: {
    userFilter: null,
    filter: Filter.All,
    sortBy: null,
    keywords: '',
    keywordsMode: Filter.All,
  },
}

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
      currentAccountStatus: AccountStatus.UNKNOWN,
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
      [ModalName.ConfirmModal]: {
        open: false,
      },
    },
    form: formDefaultState,
    page: {
      [PageKey.SettingsPage]: {
        activeTabNo: 1,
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
      topQuestions: {
        data: [],
        count: 0,
      },
      stats: {
        count: {
          users: 0,
          questions: 0,
          answers: 0,
        },
      },
    },
  }
}
