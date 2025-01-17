import { Lang, ReportReason } from 'cat-shared/utils'

export default {
  [Lang.EN]: {
    modals: {
      deleteQuestion: {
        header: 'Warning',
        description:
          'You are about to delete your question. Are you sure you want to do this ?',
      },
      reportQuestion: {
        header: 'Question reporting',
        description: 'What is the reason you are reporting this query ?',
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
}
