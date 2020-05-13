import { USER_MIN_AGE } from 'shared/utils/index'

export default {
  title: 'Registration',
  subheader: `Create your profile. You have to be at least ${USER_MIN_AGE} years old.`,
  form: {
    email: {
      label: 'Email',
    },
    username: {
      label: 'Username',
    },
    password: {
      label: 'Password',
    },
    dateOfBirth: {
      label: 'Date of birth',
    },
    country: {
      label: 'Country',
    },
  },
  buttons: {
    reset: 'Reset Form',
    login: 'Existing user ?',
    register: 'Register',
  },
}
