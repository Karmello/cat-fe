import { passedSince } from 'client/helpers'

export default {
  question: {
    header: {
      title: {
        questionNo: (i: number) => `${i + 1}`,
      },
      dropdown: {
        label: 'Opcje',
        items: {
          refresh: 'Odśwież',
          share: 'Udostępnij',
          follow: 'Obserwuj',
          unfollow: 'Przestań obserwować',
          report: 'Zgłoś',
          delete: 'Usuń',
          reanswer: 'Zmień odpowiedź',
          close: 'Zamknij',
        },
      },
    },
    content: {
      creationDateInfo: (timestamp: number): string =>
        `Utworzono ${passedSince(timestamp)}`,
      numOfVotesInfo: (numOfVotes: number): string =>
        'Odpowiedziano ' + (numOfVotes !== undefined ? `${numOfVotes}x` : '...'),
      together: 'Razem',
    },
  },
  deleteQuestion: {
    header: 'Uwaga',
    description: 'Czy napewno chcesz usunąć tą ankietę ?',
  },
  reportQuestion: {
    header: 'Zgłoszenie ankiety',
    description: 'Jaki jest powód zgłoszenia ?',
    reasons: {
      duplicate: 'Duplikat',
      badContent: 'Niestosowna treść',
      wrongLanguage: 'Inny język',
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
