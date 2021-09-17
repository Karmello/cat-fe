import { USER_MIN_AGE } from 'shared/utils/index'

export default {
  register: {
    header: 'Rejestracja',
    info: `Musisz mieć przynajmniej ${USER_MIN_AGE} lat, aby założyc konto.`,
    fields: {
      email: {
        label: 'Email',
        placeholder: 'email@domena.pl',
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
    clear: 'Wyczyść',
    submit: 'Zarejestruj',
    loader: 'Trwa tworzenie konta ...',
  },
  login: {
    header: 'Logowanie',
    fields: {
      username: 'Nazwa użytkownika',
      password: 'Hasło',
    },
    clear: 'Wyczyść',
    submit: 'Zaloguj',
    loader: 'Trwa logowanie ...',
  },
}
