import { AVATAR_SIZE } from 'utils/index'

export default {
  header: 'Settings',
  tabs: {
    personalDetails: 'User details',
    password: 'Password',
    profilePicture: 'Avatar',
  },
  password: {
    fields: {
      currentPassword: 'Current password',
      newPassword: 'New password',
    },
  },
  avatar: {
    info: `Your avatar size will be ${AVATAR_SIZE} x ${AVATAR_SIZE} pixels.`,
  },
  buttons: {
    submit: 'Submit',
    upload: 'Upload',
    browse: 'Browse ...',
    clear: 'Clear',
  },
  loader: 'Submitting ...',
  messages: {
    saved: 'Saved !',
  },
}
