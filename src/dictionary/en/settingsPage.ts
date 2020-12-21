import { AVATAR_SIZE } from 'utils/index'

export default {
  header: 'Settings',
  tabs: {
    personalDetails: 'Personal details',
    password: 'Password',
    profilePicture: 'Profile picture',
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
    browse: 'Browse',
  },
  loader: 'Submitting ...',
  messages: {
    saved: 'Saved !',
  },
}
