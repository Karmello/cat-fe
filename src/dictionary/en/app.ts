import { APP_NAME } from 'utils/index'

export default {
  appBar: {
    menu: {
      item1: APP_NAME,
      item2: 'Browse',
      item3: 'Create',
      item4: {
        item1: 'Profile',
        item2: 'Settings',
        item3: 'Logout',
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
