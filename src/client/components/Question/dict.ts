import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    nav: {
      info: '{{ current }} of {{ total }}',
    },
    contextMenu: {
      label: 'Options',
      items: {
        refresh: 'Refresh',
        follow: 'Follow',
        unfollow: 'Unfollow',
        report: 'Report',
        terminate: 'Terminate',
        delete: 'Delete',
        reanswer: 'Reanswer',
        close: 'Close',
      },
      msgs: {
        linkCopied: 'Link copied to clipboard',
        open: 'Open',
      },
    },
    content: {
      creationTimePassed: 'Created {{ timePassed }}',
      terminationTimePassed: 'Terminated {{ timePassed }}',
      creationDateTime: '({{ dateTime }})',
      terminationDateTime: '({{ dateTime }})',
      numOfVotesInfo: '{{ count }} user(s) voted',
      together: 'All together',
      myAnswer: 'You selected',
      followed: 'Followed by you',
    },
  },
}
