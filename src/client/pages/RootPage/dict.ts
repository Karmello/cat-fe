import { Lang } from 'atw-shared/utils'
import { APP_NAME } from 'client/utils'

export default {
  [Lang.EN]: {
    loader: {
      content: 'Loading ...',
    },
    topBar: {
      appName: APP_NAME,
      browse: {
        label: 'Browse',
        items: {
          all: 'All',
          random: 'Random',
        },
      },
      create: 'Create',
      menu: {
        label: 'Account',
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
    footer: {
      section1: {
        header: 'About',
        content:
          'This app was created to collect opinions and show reliable statistics without manipulating them. It can be considered a tool for building an authentic source of truth for all of us.',
      },
      section2: {
        header: 'Donation',
        content: 'If you wish, you can donate some money to us using STRIPE PAYMENTS.',
      },
      section3: {
        header: 'Contact',
        content: '',
      },
    },
    activationBox: {
      description: 'Please confirm your email address in order to activate your account.',
      buttons: {
        send: 'Send activation link',
        sent: 'Activation link sent',
      },
    },
    sessionExpired: 'Your session has expired. You have to log in again.',
  },
}
