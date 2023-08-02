import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    register: {
      header: 'Register',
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
      alreadyHaveAnAccount: 'Already have an account ?',
      login: 'Login',
    },
    login: {
      header: 'Login',
      fields: {
        username: 'Username',
        password: 'Password',
      },
      submit: 'Submit',
      clear: 'Clear',
      dontHaveAnAccount: "Don't have an account ?",
      register: 'Register',
    },
  },
}
