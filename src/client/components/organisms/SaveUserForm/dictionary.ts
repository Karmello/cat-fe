import { USER_MIN_AGE } from 'shared/utils/index'

export default (isNewUser: boolean) => ({
  title: isNewUser ? 'Registration' : 'Update your details',
  subheader: isNewUser
    ? `You have to be at least ${USER_MIN_AGE} years old to create a profile.`
    : '',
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
    submit: isNewUser ? 'Register' : 'Save',
  },
})
