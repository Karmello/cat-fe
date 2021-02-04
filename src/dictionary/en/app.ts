import { APP_NAME } from 'utils/index'

export default {
  appLoader: {
    content: 'Authenticating ...',
  },
  appBar: {
    menu: {
      item1: APP_NAME,
      item2: 'Browse',
      item3: 'Create',
      item4: {
        label: 'My account',
        items: {
          item1: 'Profile',
          item2: 'Settings',
          item3: 'Logout',
        },
      },
    },
  },
  appFooter: {
    section1: {
      header: 'Contact',
    },
    section2: {
      header: 'Donation',
    },
  },
}
