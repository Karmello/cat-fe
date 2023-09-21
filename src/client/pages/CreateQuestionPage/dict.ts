import { Lang } from 'atw-shared/utils'
import { QuestionType } from 'client/utils'

export default {
  [Lang.EN]: {
    header: 'New survey',
    fields: {
      yourQuestion: 'Question',
      answerNumber: 'Option {{ n }}',
      type: {
        label: 'Type',
        options: {
          [QuestionType.Ranking]: 'Ranking',
          [QuestionType.Rating]: 'Rating',
        },
      },
      numOfAnswers: 'Options',
      exactNumOfVotes: 'Exact number of required answers',
      numOfVotes: 'Required answers',
      minNumOfVotes: 'Minimum answers',
      maxNumOfVotes: 'Maximum answers',
      categories: {
        label: 'Categories',
        placeholder: 'Choose (max 3) ...',
        noResultsMessage: 'Nothing to display',
      },
      canBeReanswered: 'Allow to be reanswered',
    },
    message:
      'Please use English language and be careful when filling in this form as you will not be able to edit this data later.',
  },
  [Lang.PL]: {
    header: 'Nowa ankieta',
    fields: {
      yourQuestion: 'Treść pytania',
      answerNumber: 'Opcja {{ n }}',
      type: {
        label: 'Typ',
        options: {
          [QuestionType.Ranking]: 'Ranking',
          [QuestionType.Rating]: 'Ocena',
        },
      },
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
