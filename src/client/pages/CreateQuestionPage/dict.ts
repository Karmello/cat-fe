import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'New poll',
    fields: {
      yourQuestion: 'Question',
      answerNumber: 'Option {{ n }}',
      numOfAnswers: 'Number of all answers to choose from',
      exactNumOfVotes: 'Exact number of required answers',
      numOfVotes: 'Number of required answers to be selected',
      minNumOfVotes: 'Minimum answers',
      maxNumOfVotes: 'Maximum answers',
      categories: {
        label: 'Categories',
        placeholder: 'Choose (max 3) ...',
        noResultsMessage: 'Nothing to display',
      },
      canBeReanswered: 'Allow to reanswer',
    },
    message:
      'Please use English language and be careful when filling in this form as you will not be able to edit this data later.',
  },
  [Lang.PL]: {
    header: 'Nowe głosowanie',
    fields: {
      yourQuestion: 'Treść pytania',
      answerNumber: 'Opcja {{ n }}',
      numOfAnswers: 'Liczba opcji',
      exactNumOfVotes: 'Dokładna liczba odpowiedzi',
      numOfVotes: 'Wymaganych odpowiedzi',
      minNumOfVotes: 'Minimalna liczba odpowiedzi',
      maxNumOfVotes: 'Maksymalna liczba odpowiedzi',
      categories: {
        label: 'Kategorie',
        placeholder: 'wybierz (max 3) ...',
        noResultsMessage: 'Pusto',
      },
      canBeReanswered: 'Pozwól na zmianę odpowiedzi',
    },
    message:
      'Użyj języka angielskiego. Upewnij się, że formularz jest wypełniony poprawnie, ponieważ tych danych nie będziesz już mógł później edytować.',
  },
}
