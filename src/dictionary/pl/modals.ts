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
          unfollow: 'Przestań obserwować',
          report: 'Zgłoś',
          delete: 'Usuń',
          reanswer: 'Zmień odpowiedź',
          close: 'Zamknij',
        },
      },
    },
  },
  deleteQuestion: {
    header: 'Warning',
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
    content: 'Are you sure you want to proceed with this action ?',
  },
  buttons: {
    answer: 'Odpowiedź',
    back: 'Back',
    delete: 'Delete',
    close: 'Zamknij',
    report: 'Report',
    proceed: 'Proceed',
    cancel: 'Cancel',
    clear: 'Wyczyść',
  },
}
