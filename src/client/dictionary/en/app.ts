import { APP_NAME } from 'client/utils'

export default {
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
}
