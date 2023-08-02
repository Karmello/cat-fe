import { Lang, ReportReason } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    modals: {
      deleteQuestion: {
        header: 'Warning',
        description:
          'You are about to delete your question. Are you sure you want to do this ?',
      },
      terminateQuestion: {
        header: 'Terminating',
        description:
          'You are about to terminate your question. The question will stay visible, although no one will ever be able to answer it anymore. The action is irreversible. Are you sure you want to proceed ?',
      },
      reportQuestion: {
        header: 'Reporting the question',
        description: 'What is the reason you are reporting the question ?',
        reasons: {
          [ReportReason.BadContent]: 'It has got an inappropriate content',
          [ReportReason.Duplicate]: 'It is a duplicate',
          [ReportReason.WrongLanguage]: 'It is written in a wrong language',
          [ReportReason.WrongCategory]: 'It has got a wrong category',
          [ReportReason.Other]: 'Other',
        },
      },
      noAccess: {
        header: 'Stop',
        description: {
          actionNotAllowedReasonOne: 'You need to be logged in.',
          actionNotAllowedReasonTwo: 'You need to confirm your e-mail.',
          actionNotAllowedReasonThree:
            'To activate all the features for good, please go to settings and make one time payment.',
        },
      },
      deleteAccount: {
        header: 'Deactivation',
        content: 'Are you sure you want to proceed with this action ?',
      },
    },
  },
  [Lang.PL]: {
    modals: {
      deleteQuestion: {
        header: 'Uwaga',
        description:
          'You are about to delete your question. Are you sure you want to do this ?',
      },
      terminateQuestion: {
        header: 'Terminating',
        description:
          'You are about to terminate your question. The question will stay visible, although no one will ever be able to answer it anymore. The action is irreversible. Are you sure you want to proceed ?',
      },
      reportQuestion: {
        header: 'Reporting the question',
        description: 'What is the reason you are reporting the question ?',
        reasons: {
          [ReportReason.BadContent]: 'It has got an inappropriate content',
          [ReportReason.Duplicate]: 'It is a duplicate',
          [ReportReason.WrongLanguage]: 'It is written in a wrong language',
          [ReportReason.WrongCategory]: 'It has got a wrong category',
          [ReportReason.Other]: 'Other',
        },
      },
      noAccess: {
        header: 'Stop',
        description: {
          actionNotAllowedReasonOne: 'Musisz być zalogowany.',
          actionNotAllowedReasonTwo: 'Musisz potwierdzić swój email.',
          actionNotAllowedReasonThree:
            'To activate all the features for good, please go to settings and make one time payment.',
        },
      },
      deleteAccount: {
        header: 'Deaktywacja konta',
        content: 'Are you sure you want to proceed with this action ?',
      },
    },
  },
}
