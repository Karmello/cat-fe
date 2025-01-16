import { Lang } from 'cat-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Question creator',
    headerPreview: 'New question (PREVIEW)',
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
      category: {
        label: 'Category',
        placeholder: 'select ...',
      },
      correctOptions: {
        label: 'Correct options',
        placeholder: 'select ...',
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
      category: {
        label: 'Kategoria',
        placeholder: 'wybierz ...',
      },
      correctOptions: {
        label: 'Poprawne odpowiedzi',
        placeholder: 'wybierz ...',
      },
    },
    messages: [
      '- używaj wyłącznie języka angielskiego',
      '- upewnij się, że formularz jest wypełniony poprawnie, ponieważ tych danych nie będziesz już mógł później edytować',
      '- możesz wyświetlić podgląd swojej sondy zanim ją dodasz',
    ],
  },
}
