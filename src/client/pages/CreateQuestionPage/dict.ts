import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'New question',
    fields: {
      type: {
        label: 'Type',
        options: {
          singleChoice: 'Single choice',
          multiChoiceExact: 'Multiple choice (exact number of answers to be selected)',
          multiChoiceRange: 'Multiple choice (range of answers to be selected)',
          rating: 'Rating (1-5, 1-10)',
        },
      },
      yourQuestion: 'Question',
      answerNumber: 'Answer {{ n }}',
      numOfOptions: 'Number of answers',
      numOfSelectableOptions: 'Number of answers to be selected',
      categories: {
        label: 'Categories',
        placeholder: 'choose (max 3) ...',
      },
      canBeReanswered: 'Allow to resubmit',
    },
    messages: [
      '- please use English language',
      '- be careful when filling in this form, as you will not be able to edit this data later',
      '- you can preview your new question before clicking create',
    ],
  },
  [Lang.PL]: {
    header: 'Nowe pytanie',
    fields: {
      type: {
        label: 'Rodzaj',
        options: {
          singleChoice: 'Pojedynczy wybór',
          multiChoiceExact: 'Wielokrotny wybór (dokładna liczba odpowiedzi)',
          multiChoiceRange: 'Wielokrotny wybór (liczba odpowiedzi z przedziału)',
          rating: 'Ocena (1-5, 1-10)',
        },
      },
      yourQuestion: 'Treść pytania',
      answerNumber: 'Odpowiedź {{ n }}',
      numOfOptions: 'Ilość odpowiedzi',
      numOfSelectableOptions: 'Ilość odpowiedzi do zaznaczenia',
      categories: {
        label: 'Kategorie',
        placeholder: 'wybierz (max 3) ...',
      },
      canBeReanswered: 'Możliwa zmiana odpowiedzi',
    },
    messages: [
      '- używaj wyłącznie języka angielskiego',
      '- upewnij się, że formularz jest wypełniony poprawnie, ponieważ tych danych nie będziesz już mógł później edytować',
      '- możesz wyświetlić podgląd swojego pytania zanim je dodasz',
    ],
  },
}
