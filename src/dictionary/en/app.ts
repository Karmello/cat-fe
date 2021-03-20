import { APP_NAME } from 'utils/index'

export default {
  appLoader: {
    content: 'Authenticating ...',
  },
  appBar: {
    menu: {
      appName: APP_NAME,
      browse: 'Browse',
      create: 'Create',
      options: {
        label: 'Options',
        items: {
          profile: 'Profile',
          settings: 'Settings',
          donation: 'Donation',
          logout: 'Logout',
          login: 'Login',
        },
      },
    },
  },
  appFooter: {
    section1: {
      header: 'Contact',
    },
  },
}
