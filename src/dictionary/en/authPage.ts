import { USER_MIN_AGE } from 'shared/utils/index'

export default {
  register: {
    header: 'Register',
    info: `You have to be at least ${USER_MIN_AGE} years old to create a profile.`,
    fields: {
      email: {
        label: 'Email',
        placeholder: 'email@example.com',
      },
      username: 'Username',
      password: 'Password',
      dateOfBirth: 'Date of birth',
      country: 'Country',
      sex: 'Sex',
    },
    submit: 'Submit',
  },
  login: {
    header: 'Login',
    fields: {
      username: 'Username',
      password: 'Password',
    },
    submit: 'Submit',
  },
}
