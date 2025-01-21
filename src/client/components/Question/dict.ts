import { Lang, QuestionType } from 'cat-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Can Answer That ?',
    nav: {
      info: '{{ current }} of {{ total }}',
      info_page: '{{ current }} of {{ total }} (#{{pageNo}})',
    },
    contextMenu: {
      items: {
        copyLink: 'Copy link',
        openInNewTab: 'Open in new tab',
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
      correctAnswers: 'Correct answers',
      correctAnswers_one: 'Correct answer',
    },
    type: {
      [QuestionType.SingleChoice]: 'Single choice',
      [QuestionType.MultiChoice]: 'Multiple choice',
    },
  },
}
