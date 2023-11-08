import { Lang } from 'atw-shared/utils'
import { APP_NAME, APP_NAME_SHORT } from 'client/utils'

export default {
  [Lang.EN]: {
    topBar: {
      appName: APP_NAME,
      appNameShort: APP_NAME_SHORT,
      browse: {
        label: 'Browse',
        items: {
          all: 'All questions',
          random: 'Randomly',
        },
      },
      create: 'Add question',
      menu: {
        label: 'Account',
        items: {
          profile: 'Profile',
          settings: 'Settings',
          logout: 'Log out',
          login: 'Log in',
        },
      },
      loggedInAs: 'Logged in as',
      loggedOut: 'Logged out',
    },
    footer: {
      section1: {
        header: 'About',
        content: 'This app was created to ...',
      },
      section2: {
        header: 'Contact',
        content:
          'Do not hesitate to get in touch in case you have some questions, comments or suggestions.',
      },
      section3: {
        header: 'Donation',
        content: 'If you wish, you can donate money using STRIPE PAYMENTS.',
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
  [Lang.PL]: {
    topBar: {
      appName: APP_NAME,
      appNameShort: APP_NAME_SHORT,
      browse: {
        label: 'Przeglądaj',
        items: {
          all: 'Wszystkie pytania',
          random: 'Losowo',
        },
      },
      create: 'Dodaj pytanie',
      menu: {
        label: 'Konto',
        items: {
          profile: 'Profil',
          settings: 'Ustawienia',
          logout: 'Wyloguj',
          login: 'Zaloguj',
        },
      },
      loggedInAs: 'Zalogowano jako',
      loggedOut: 'Nie zalogowano',
    },
    footer: {
      section1: {
        header: 'Aplikacja',
        content: 'Ta aplikacja ...',
      },
      section2: {
        header: 'Kontakt',
        content: 'Wyślij email, jeżeli masz jakieś pytania, uwagi lub sugestie.',
      },
      section3: {
        header: 'Darowizna',
        content: 'Możesz przesłać darowiznę przy użyciu serwisu STRIPE PAYMENTS.',
      },
    },
    activationBox: {
      description: 'Proszę potwierdź swój adres email w celu aktywacji konta.',
      buttons: {
        send: 'Wyślij link aktywacyjny',
        sent: 'Link aktywacyjny wysłany',
      },
    },
  },
}
