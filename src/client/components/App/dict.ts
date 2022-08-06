import { Lang } from 'atw-shared/utils'
import { APP_NAME } from 'client/utils'
import { passedSince } from 'client/helpers'

export default {
  [Lang.EN]: {
    appLoader: {
      content: 'Authenticating ...',
    },
    appBar: {
      appName: APP_NAME,
      browse: 'Browse',
      create: 'Create',
      menu: {
        label: 'Menu',
        items: {
          profile: 'Profile',
          settings: 'Settings',
          donation: 'Donation',
          about: 'About',
          logout: 'Logout',
          login: 'Login',
        },
      },
    },
    appFooter: {
      section1: {
        header: 'Contact',
      },
    },
    modals: {
      question: {
        header: {
          title: {
            questionNo: (i: number) => `${i + 1}`,
          },
          dropdown: {
            label: 'Options',
            items: {
              refresh: 'Refresh',
              share: 'Share',
              follow: 'Follow',
              unfollow: 'Unfollow',
              report: 'Report',
              delete: 'Delete',
              reanswer: 'Reanswer',
              close: 'Close',
            },
          },
        },
        content: {
          creationDateInfo: (timestamp: number): string =>
            `Created ${passedSince(timestamp)}`,
          numOfVotesInfo: (numOfVotes: number): string =>
            'Answered ' + (numOfVotes !== undefined ? `${numOfVotes}x` : '...'),
          together: 'All together',
        },
      },
      deleteQuestion: {
        header: 'Warning',
        description:
          'You are about to delete your question. Are you sure you wanna do this ?',
      },
      reportQuestion: {
        header: 'Reporting the question',
        description: 'What is the reason you are reporting the question ?',
        reasons: {
          duplicate: 'It is a duplicate',
          badContent: 'It has got an inappropriate content',
          wrongLanguage: 'It is written in a wrong language',
        },
        msgs: {
          questionReportedMsg: 'We have got your report',
          questionAlreadyReportedMsg: 'You cannot report the same question twice',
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
      confirm: {
        content: 'Are you sure you want to proceed with this action ?',
      },
      buttons: {
        answer: 'Answer',
        back: 'Back',
        delete: 'Delete',
        close: 'Close',
        report: 'Report',
        proceed: 'Proceed',
        cancel: 'Cancel',
        clear: 'Clear',
      },
    },
  },
}
