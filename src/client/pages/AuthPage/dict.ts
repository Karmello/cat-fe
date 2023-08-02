import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    register: {
      header: 'Register',
      fields: {
        email: {
          label: 'Email',
          placeholder: 'username@domain.com',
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
  [Lang.PL]: {
    register: {
      header: 'Nowe konto',
      fields: {
        email: {
          label: 'Email',
          placeholder: 'nazwa@domena.pl',
        },
        username: 'Nazwa użytkownika',
        password: 'Hasło',
        dateOfBirth: {
          label: 'Data urodzenia',
          placeholder: 'Wybierz ...',
          format: 'DD-MM-YYYY',
        },
        country: {
          label: 'Miejsce zamieszkania',
          placeholder: 'Wybierz ...',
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
    },
  },
}
