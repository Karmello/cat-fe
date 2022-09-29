import { Filter, AccountStatus } from 'atw-shared/utils'
import { State, ModalName, EnvState, PageKey } from 'client/utils'
import { getEnv } from 'client/helpers'

export default (state: State) => {
  const { configuration } = state
  let environment: EnvState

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
