import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'New poll',
    fields: {
      multiChoice: {
        off: 'Single choice',
        on: 'Multichoice',
      },
      exactNumOfSelectableOptions: {
        on: 'Exact',
        off: 'Range',
      },
      yourQuestion: 'Question',
      answerNumber: 'Option {{ n }}',
      numOfOptions: 'Number of answers to choose from',
      numOfSelectableOptions: 'Number of required answers to be selected',
      categories: {
        label: 'Categories',
        placeholder: 'choose (max 3) ...',
        noResultsMessage: 'Nothing to display',
      },
      canBeReanswered: 'Allow to reanswer',
    },
    message:
      'Please use English language and be careful when filling in this form as you will not be able to edit this data later. You can preview your question before clicking create.',
    exampleQuestionPopulator: {
      oneOfTwo: 'One of two',
      multiChoice: 'Multichoice',
      rating: 'Rating',
    },
  },
  [Lang.PL]: {
    header: 'Nowe głosowanie',
    fields: {
      multiChoice: {
        off: 'Single choice',
        on: 'Multichoice',
      },
      exactNumOfSelectableOptions: {
        on: 'Exact',
        off: 'Range',
      },
      yourQuestion: 'Treść pytania',
      answerNumber: 'Opcja {{ n }}',
      numOfOptions: 'Liczba opcji',
      numOfSelectableOptions: 'Number of required answers to be selected',
      categories: {
        label: 'Kategorie',
        placeholder: 'wybierz (max 3) ...',
        noResultsMessage: 'Pusto',
      },
      canBeReanswered: 'Pozwól na zmianę odpowiedzi',
    },
    message:
      'Użyj języka angielskiego. Upewnij się, że formularz jest wypełniony poprawnie, ponieważ tych danych nie będziesz już mógł później edytować.',
    exampleQuestionPopulator: {
      oneOfTwo: 'One of two',
      multiChoice: 'Multichoice',
      rating: 'Rating',
    },
  },
}
