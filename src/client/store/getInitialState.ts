import { Filter, AccountStatus } from 'atw-shared/utils'
import { State, ModalName, PageKey } from 'client/utils'

export default (state: State) => {
  const { configuration } = state
  let environment

  if (configuration && configuration.serverSideRendered) {
    environment = state.environment
  } else {
    environment = {}
  }

  return {
    environment,
    configuration: {
      ...state.configuration,
    },
    app: {
      accountStatus: AccountStatus.UNKNOWN,
    },
    modal: {
      [ModalName.QuestionModal]: {
        open: false,
        questionId: null,
        questionNo: undefined,
      },
      [ModalName.DeleteQuestionModal]: {
        open: false,
      },
      [ModalName.TerminateQuestionModal]: {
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
    page: {
      [PageKey.BrowseQuestionsPage]: {
        tab: Filter.All,
        user: null,
        pageNo: 1,
        categories: [],
        search: '',
      },
      [PageKey.SettingsPage]: {
        tabNo: 1,
      },
    },
    api: {
      user: null,
      newQuestion: null,
    },
  }
}
