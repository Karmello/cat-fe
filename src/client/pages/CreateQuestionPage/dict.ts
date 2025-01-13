import { Lang } from 'cat-shared/utils'

export default {
  [Lang.EN]: {
    header: 'New question',
    headerPreview: 'New question (PREVIEW)',
    exampleBtn: 'Example data',
    fields: {
      type: {
        label: 'Type',
        options: {
          singleChoice: 'Single choice',
          multiChoice: 'Multiple choice',
        },
      },
      yourQuestion: 'Question',
      answerNumber: 'Option {{ n }}',
      numOfOptions: 'Number of options to choose from',
      categories: {
        label: 'Categories',
        placeholder: 'choose (max 3) ...',
      },
    },
    messages: [
      '- please use English language',
      '- be careful when filling in this form, as you will not be able to edit this data later',
      '- you will see the preview of your new question before adding it',
    ],
  },
  [Lang.PL]: {
    header: 'Nowa sonda',
    headerPreview: 'Nowa sonda (PODGLĄD)',
    exampleBtn: 'Example data',
    fields: {
      type: {
        label: 'Rodzaj',
        options: {
          singleChoice: 'Pojedynczy wybór',
          multiChoice: 'Wielokrotny wybór',
        },
      },
      yourQuestion: 'Opis',
      answerNumber: 'Opcja {{ n }}',
      numOfOptions: 'Ilość opcji',
      categories: {
        label: 'Kategorie',
        placeholder: 'wybierz (max 3) ...',
      },
    },
    messages: [
      '- używaj wyłącznie języka angielskiego',
      '- upewnij się, że formularz jest wypełniony poprawnie, ponieważ tych danych nie będziesz już mógł później edytować',
      '- możesz wyświetlić podgląd swojej sondy zanim ją dodasz',
    ],
  },
}
