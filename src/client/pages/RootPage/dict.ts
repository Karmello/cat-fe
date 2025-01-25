import { Lang } from 'cat-shared/utils'
import { APP_NAME, APP_NAME_SHORT } from 'client/utils'

export default {
  [Lang.EN]: {
    topBar: {
      appName: APP_NAME,
      appNameShort: APP_NAME_SHORT,
      browse: {
        label: 'Actions',
        items: {
          all: 'Question browser',
          random: 'Randomizer',
        },
      },
      creator: 'Creator',
      dataManager: 'Data manager',
      menu: {
        label: 'Account',
        items: {
          profile: 'Profile',
          settings: 'Settings',
          logout: 'Log out',
          login: 'Log in',
          register: 'Register',
        },
      },
      loggedInAs: 'Logged in as',
      loggedOut: 'Logged out',
      dontHaveAnAccount: "Don't have an account yet ? Click to register",
    },
    footer: {
      section1: {
        header: 'About',
        content:
          '"Can Answer That App" is a Quiz Web application consisting of tons of questions divided into different categories.',
      },
      section2: {
        header: 'Contact',
        content:
          'Do not hesitate to get in touch in case you have some questions, comments or suggestions.',
      },
      section3: {
        header: 'Donation',
        content:
          "You don't know what to do with you money ? Donate using STRIPE PAYMENTS.",
        fbBtn: 'FB fun page',
      },
    },
    activationBox: {
      description: 'Please confirm your email address in order to activate your account.',
      buttons: {
        send: 'Send activation link',
        sent: 'Activation link sent',
      },
    },
  },
}
