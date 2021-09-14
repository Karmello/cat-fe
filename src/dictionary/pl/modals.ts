import { passedSince } from 'client/helpers/index'

export default {
  question: {
    header: {
      title: {
        questionNo: (i: number) => `${i + 1}`,
      },
      dropdown: {
        label: 'Opcje',
        items: {
          share: 'Udostępnij',
          follow: 'Obserwuj',
          unfollow: 'Odobserwuj',
          report: 'Zgłoś',
          delete: 'Usuń',
          reanswer: 'Zmień odpowiedź',
          close: 'Zamknij',
        },
      },
    },
    content: {
      creationDateInfo: (timestamp: number): string => `Utworzono ${passedSince(timestamp)}`,
      numOfVotesInfo: (numOfVotes: number): string => `Odpowiedziano ${numOfVotes}x`,
    },
  },
  deleteQuestion: {
    header: 'Uwaga',
    description: "You're about to delete your question. Are you sure you wanna do this ?",
  },
  reportQuestion: {
    header: 'Reporting the question',
    description: "What's the reason you're reporting the question ?",
    reasons: {
      duplicate: "It's a duplicate",
      badContent: "It's got an inappropriate content",
      wrongLanguage: "It's written in a wrong language",
    },
  },
  noAccess: {
    header: 'Stop',
    description: {
      actionNotAllowedReasonOne: 'Musisz być zalogowany.',
      actionNotAllowedReasonTwo: 'Musisz potwierdzić swój e-mail.',
      actionNotAllowedReasonThree:
        'Aby raz na zawsze aktywować pełną funkcjonalność serwisu, przejdź do ustawień i dokonaj jednorazowej wpłaty.',
    },
  },
  confirm: {
    content: 'Czy napewno chcesz kontynuować ?',
  },
  buttons: {
    answer: 'Odpowiedź',
    back: 'Nie ',
    delete: 'Usuń',
    close: 'Zamknij',
    report: 'Zgłoś',
    proceed: 'Tak',
    cancel: 'Anuluj',
    clear: 'Wyczyść',
  },
}
