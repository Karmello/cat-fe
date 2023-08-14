import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    register: {
      header: 'Register',
      fields: {
        username: 'Username',
        password: 'Password',
        dateOfBirth: {
          label: 'Date of birth',
          placeholder: 'select ...',
          format: 'DD-MM-YYYY',
        },
        country: {
          label: 'Country of residence',
          placeholder: 'select ...',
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
      forgotPassword: 'Forgot my password',
    },
    recover: {
      header: 'Recover password',
      submit: 'Recover',
      clear: 'Clear',
    },
  },
  [Lang.PL]: {
    register: {
      header: 'Nowe konto',
      fields: {
        username: 'Nazwa użytkownika',
        password: 'Hasło',
        dateOfBirth: {
          label: 'Data urodzenia',
          placeholder: 'wybierz ...',
          format: 'DD-MM-YYYY',
        },
        country: {
          label: 'Miejsce zamieszkania',
          placeholder: 'wybierz ...',
        },
        sex: 'Płeć',
      },
      submit: 'Zarejetruj',
      clear: 'Wyczyść',
      alreadyHaveAnAccount: 'Masz już konto ?',
      login: 'Zaloguj się',
    },
    login: {
      header: 'Logowanie',
      fields: {
        username: 'Nazwa użytkownika',
        password: 'Hasło',
      },
      submit: 'Zaloguj',
      clear: 'Wyczyść',
      dontHaveAnAccount: 'Nie masz jeszcze konta ?',
      register: 'Zarejestruj się',
      forgotPassword: 'Zapomniałem hasła',
    },
    recover: {
      header: 'Odzyskiwanie hasła',
      submit: 'Odzyskaj',
      clear: 'Wyczyść',
    },
  },
}
