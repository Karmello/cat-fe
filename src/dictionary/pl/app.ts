import { APP_NAME } from 'utils/index'

export default {
  appLoader: {
    content: 'Trwa uwierzytelnianie ...',
  },
  appBar: {
    appName: APP_NAME,
    browse: 'Przeglądaj',
    create: 'Dodaj',
    menu: {
      label: 'Menu',
      items: {
        profile: 'Profil',
        settings: 'Ustawienia',
        donation: 'Wsparcie',
        about: 'Projekt',
        logout: 'Wyloguj',
        login: 'Zaloguj',
      },
    },
  },
  appFooter: {
    section1: {
      header: 'Kontakt',
    },
  },
}
