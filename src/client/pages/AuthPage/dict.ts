import { USER_MIN_AGE, Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    register: {
      header: 'Register',
      info: `You must be at least ${USER_MIN_AGE} years old to create an account.`,
      fields: {
        email: {
          label: 'Email',
          placeholder: 'email@example.com',
        },
        username: 'Username',
        password: 'Password',
        dateOfBirth: {
          label: 'Date of birth',
          placeholder: 'Select ...',
          format: 'DD-MM-YYYY',
        },
        country: {
          label: 'Country of residence',
          placeholder: 'Select ...',
        },
        sex: 'Sex',
      },
      submit: 'Submit',
      clear: 'Clear',
      loader: 'Saving ...',
    },
    login: {
      header: 'Login',
      fields: {
        username: 'Username',
        password: 'Password',
      },
      submit: 'Submit',
      clear: 'Clear',
      loader: 'Submitting ...',
    },
  },
}
