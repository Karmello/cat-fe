import { Filter, AccountStatus, SortBy } from 'atw-shared/utils'
import { State, PageKey, FormName, ModalName, Env } from 'client/utils'
import { getEnv } from 'client/helpers'

export const formDefaultState = {
  [FormName.BrowseQuestionsForm]: {
    userFilter: null,
    filter: Filter.All,
    sortBy: SortBy.DateCreated,
    keywords: '',
    keywordsMode: Filter.All,
  },
}

export default (state: State) => {
  const { configuration } = state
  let environment: Env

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
      accountStatus: AccountStatus.UNKNOWN,
      snackBar: {
        type: null,
        msg: '',
      },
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
      [ModalName.DeleteAccountModal]: {
        open: false,
      },
    },
    form: formDefaultState,
    page: {
      [PageKey.SettingsPage]: {
        activeTabNo: 1,
      },
    },
    api: {
      user: null,
      newQuestion: null,
    },
  }
}
