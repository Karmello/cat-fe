import { Filter, AccountStatus } from 'atw-shared/utils'
import { State, ModalName, PageKey } from 'client/utils'

export default (state: State) => {
  const { configuration } = state
  let environment

  if (configuration && configuration.serverSideRendered) {
    environment = state.environment
  } else {
    environment = {
      AWS_BUCKET_URL: process.env.AWS_BUCKET_URL,
      RECAPTCHA_SITE_KEY: process.env.RECAPTCHA_SITE_KEY,
      DONATION_PAYMENT_LINK: process.env.DONATION_PAYMENT_LINK,
      FULL_ACCOUNT_PAYMENT_LINK: process.env.FULL_ACCOUNT_PAYMENT_LINK,
    }

    console.log(environment)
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
