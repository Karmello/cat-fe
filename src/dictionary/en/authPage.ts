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
      dateOfBirth: {
        label: 'Date of birth',
        placeholder: 'Select ...',
        format: 'DD-MM-YYYY',
      },
      country: {
        label: 'Country',
        placeholder: 'Select ...',
      },
      sex: 'Sex',
    },
    submit: 'Submit',
    loader: 'Saving ...',
  },
  login: {
    header: 'Login',
    fields: {
      username: 'Username',
      password: 'Password',
    },
    submit: 'Submit',
    loader: 'Submitting ...',
  },
}
