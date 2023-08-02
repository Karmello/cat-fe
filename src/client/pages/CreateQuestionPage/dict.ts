import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Create new survey',
    fields: {
      yourQuestion: 'Question',
      answerNumber: 'Answer {{ n }}',
      numOfAnswers: 'Answers',
      exactNumOfVotes: 'Exact number of selectable answers',
      numOfVotes: 'Selectable answers',
      minNumOfVotes: 'Selectable answers (min)',
      maxNumOfVotes: 'Selectable answers (max)',
      categories: {
        label: 'Categories',
        placeholder: 'Choose (max 3) ...',
        noResultsMessage: 'Nothing to display',
      },
    },
    buttons: {
      create: 'Create',
    },
  },
  [Lang.PL]: {
    header: 'Nowa ankieta',
    fields: {
      yourQuestion: 'Treść pytania',
      answerNumber: 'Odpowiedź {{ n }}',
      numOfAnswers: 'Liczba odpowiedzi',
      exactNumOfVotes: 'Exact number of selectable answers',
      numOfVotes: 'Selectable answers',
      minNumOfVotes: 'Selectable answers (min)',
      maxNumOfVotes: 'Selectable answers (max)',
      categories: {
        label: 'Kategorie',
        placeholder: 'Wybierz (max 3) ...',
        noResultsMessage: 'Lista pusta',
      },
    },
    buttons: {
      create: 'Utwórz',
    },
  },
}
