import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    nav: {
      info: '{{ current }} of {{ total }}',
    },
    contextMenu: {
      items: {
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
    },
    content: {
      creationTimePassed: 'Created {{ timePassed }}',
      terminationTimePassed: 'Terminated {{ timePassed }}',
      submissionTimePassed: 'Answered {{ timePassed }}',
      creationDateTime: '({{ dateTime }})',
      terminationDateTime: '({{ dateTime }})',
      submittedTimes_one: 'Answered by {{ count }} user',
      submittedTimes: 'Answered by {{ count }} user(s)',
    },
  },
  [Lang.PL]: {
    nav: {
      info: '{{ current }} z {{ total }}',
    },
    contextMenu: {
      items: {
        report: 'Zgłoś',
        terminate: 'Zamknij',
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
    },
    content: {
      creationTimePassed: 'Utworzono {{ timePassed }}',
      terminationTimePassed: 'Zakończono {{ timePassed }}',
      submissionTimePassed: 'Odpowiedziano {{ timePassed }}',
      creationDateTime: '({{ dateTime }})',
      terminationDateTime: '({{ dateTime }})',
      submittedTimes_one: 'Odpowiedział {{ count }} użytkownik',
      submittedTimes: 'Odpowiedziało {{ count }} użytkowników',
    },
  },
}
