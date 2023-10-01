import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'New query',
    fields: {
      type: {
        label: 'Type',
        options: {
          singleChoice: 'Single choice',
          multiChoiceExact:
            'Multiple choice (exact number of required options to be selected)',
          multiChoiceRange: 'Multiple choice (range of required options to be selected)',
          rating: 'Rating',
        },
      },
      yourQuestion: 'Description',
      answerNumber: 'Option {{ n }}',
      numOfOptions: 'Number of options to choose from',
      numOfSelectableOptions: 'Number of required options to be selected',
      categories: {
        label: 'Categories',
        placeholder: 'choose (max 3) ...',
        noResultsMessage: 'Nothing to display',
      },
      canBeReanswered: 'Allow to resubmit',
    },
    message:
      'Please use English language and be careful when filling in this form, as you will not be able to edit this data later. You can preview your new query before clicking create.',
  },
  [Lang.PL]: {
    header: 'Nowa ankieta',
    fields: {
      type: {
        label: 'Rodzaj',
        options: {
          singleChoice: 'Pojedynczy wybór',
          multiChoiceExact: 'Wielokrotny wybór (dokładna liczba wymaganych odpowiedzi)',
          multiChoiceRange: 'Wielokrotny wybór (przedział wymaganych odpowiedzi)',
          rating: 'Rating',
        },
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
      'Używaj wyłącznie języka angielskiego. Upewnij się, że formularz jest wypełniony poprawnie, ponieważ tych danych nie będziesz już mógł później edytować. Możesz wyświetlić podgląd ankiety zanim ją dodasz.',
  },
}
