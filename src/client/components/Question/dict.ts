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
      together: 'All together',
      myAnswer: 'You selected',
      followed: 'Followed by you',
    },
  },
}
