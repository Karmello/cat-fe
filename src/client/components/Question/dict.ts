import { Lang, QuestionType } from 'cat-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Question',
    nav: {
      info: '{{ current }} of {{ total }}',
      info_page: '{{ current }} of {{ total }} (#{{pageNo}})',
    },
    contextMenu: {
      items: {
        report: 'Report',
        delete: 'Delete',
      },
      msgs: {
        linkCopied: 'Link copied to clipboard',
        open: 'Open',
      },
    },
    buttons: {
      follow: 'Follow',
      unfollow: 'Followed',
    },
    info: {
      creationTimePassed: 'Created {{ timePassed }}',
      submissionTimePassed: 'Answered {{ timePassed }}',
      creationDateTime: '({{ dateTime }})',
      submittedTimes_one: 'Answered by {{ count }} user',
      submittedTimes: 'Answered by {{ count }} users',
    },
    content: {
      total: 'Total',
      average: 'Average',
      correctAnswer: 'Correct answer',
    },
    type: {
      [QuestionType.SingleChoice]: 'Single choice',
      [QuestionType.MultiChoice]: 'Multiple choice',
    },
  },
  [Lang.PL]: {
    header: 'Sonda',
    nav: {
      info: '{{ current }} z {{ total }}',
      info_page: '{{ current }} z {{ total }} (#{{pageNo}})',
    },
    contextMenu: {
      items: {
        report: 'Zgłoś',
        delete: 'Usuń',
      },
      msgs: {
        linkCopied: 'Link skopiowany',
        open: 'Otwórz',
      },
    },
    buttons: {
      follow: 'Obserwuj',
      unfollow: 'Obserwujesz',
    },
    info: {
      creationTimePassed: 'Utworzono {{ timePassed }}',
      terminationTimePassed: 'Zakończono {{ timePassed }}',
      submissionTimePassed: 'Odpowiedziano {{ timePassed }}',
      creationDateTime: '({{ dateTime }})',
      submittedTimes_one: 'Odpowiedział {{ count }} użytkownik',
      submittedTimes: 'Odpowiedziało {{ count }} użytkowników',
    },
    content: {
      total: 'Razem',
      average: 'Średnia',
      correctAnswer: 'Poprawna odpowiedź',
    },
    type: {
      [QuestionType.SingleChoice]: 'Pojedynczy wybór',
      [QuestionType.MultiChoice]: 'Wielokrotny wybór',
    },
  },
}
