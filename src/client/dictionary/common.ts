import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    buttons: {
      answer: 'Answer',
      back: 'Back',
      delete: 'Delete',
      close: 'Close',
      report: 'Report',
      proceed: 'Proceed',
      vote: 'Vote',
      cancel: 'Cancel',
      clear: 'Clear',
      reset: 'Reset',
      deactivate: 'Deactivate',
      save: 'Save',
      preview: 'Preview',
      terminate: 'Terminate',
      share: 'Share',
      create: 'Create',
      more: 'More',
    },
    errors: {
      somethingWentWrong: 'Something went wrong !',
      requestTimeout: 'Request timeout !',
    },
    sex: {
      female: 'Female',
      male: 'Male',
    },
    info: {
      nothingToDisplay: 'Nothing to display',
    },
    validation: {
      required: 'is required',
      minLength: 'must be {{ min }} characters at min',
      maxLength: 'must be {{ max }} characters at max',
      invalid: 'is invalid',
      invalidChars: 'contains invalid character(s)',
    },
    question: {
      selectExactly_one: 'Select exactly {{ count }} answer',
      selectExactly_other: 'Select exactly {{ count }} answers',
      selectBetween: 'Select between {{ min }} and {{ max }} answers',
    },
  },
  [Lang.PL]: {
    buttons: {
      delete: 'Usuń',
      close: 'Zamknij',
      report: 'Zgłoś',
      proceed: 'Kontynuuj',
      vote: 'Głosuj',
      cancel: 'Anuluj',
      clear: 'Wyczyść',
      reset: 'Resetuj',
      deactivate: 'Deaktywuj',
      save: 'Zapisz',
      terminate: 'Zakończ',
      share: 'Udostępnij',
      create: 'Utwórz',
      more: 'Więcej',
    },
    errors: {
      somethingWentWrong: 'Coś poszło nie tak !',
      requestTimeout: 'Nie udało się uzyskać odpowiedzi !',
    },
    sex: {
      female: 'Kobieta',
      male: 'Mężczyzna',
    },
    info: {
      nothingToDisplay: 'Lista pusta',
    },
    validation: {
      required: 'jest polem wymaganym',
      minLength: 'musi mieć przynajmniej {{ min }} znaków',
      maxLength: 'może mieć maksymalnie {{ max }} znaków',
      invalid: 'ma niepoprawną wartość',
      invalidChars: 'ma niedozwolone znaki',
    },
    question: {
      selectExactly_one: 'Zaznacz dokładnie {{ count }} odpowiedź',
      selectExactly_other: 'Zaznacz dokładnie {{ count }} odpowiedzi',
      selectBetween: 'Zaznacz od {{ min }} do {{ max }} odpowiedzi',
    },
  },
}
