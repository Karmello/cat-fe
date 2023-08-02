import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    nav: {
      info: '{{ current }} of {{ total }}',
    },
    contextMenu: {
      items: {
        refresh: 'Refresh',
        report: 'Report',
        terminate: 'Terminate',
        delete: 'Delete',
        reanswer: 'Reanswer',
      },
      msgs: {
        linkCopied: 'Link copied to clipboard',
        open: 'Open',
      },
    },
    buttons: {
      follow: 'Follow',
      unfollow: 'Unfollow',
      close: 'Close',
    },
    content: {
      creationTimePassed: 'Created {{ timePassed }}',
      terminationTimePassed: 'Terminated {{ timePassed }}',
      creationDateTime: '({{ dateTime }})',
      terminationDateTime: '({{ dateTime }})',
      numOfVotesInfo_one: '{{ count }} user voted',
      numOfVotesInfo_other: '{{ count }} user(s) voted',
    },
  },
  [Lang.PL]: {
    nav: {
      info: '{{ current }} z {{ total }}',
    },
    contextMenu: {
      items: {
        refresh: 'Odśwież',
        report: 'Zgłoś',
        terminate: 'Zakończ',
        delete: 'Usuń',
        reanswer: 'Zmień odpowiedź',
      },
      msgs: {
        linkCopied: 'Link skopiowany',
        open: 'Otwórz',
      },
    },
    buttons: {
      follow: 'Obserwuj',
      unfollow: 'Nie obserwuj',
      close: 'Zamknij',
    },
    content: {
      creationTimePassed: 'Utworzono {{ timePassed }}',
      terminationTimePassed: 'Zakończono {{ timePassed }}',
      creationDateTime: '({{ dateTime }})',
      terminationDateTime: '({{ dateTime }})',
      numOfVotesInfo_one: 'Odpowiedział {{ count }} użytkownik',
      numOfVotesInfo_other: 'Odpowiedziało {{ count }} użytkowników',
    },
  },
}
