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
        share: 'Share',
        follow: 'Follow',
        unfollow: 'Unfollow',
        report: 'Report',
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
      creationDateTime: '({{ dateTime }})',
      numOfVotesInfo: '{{ count }} user(s) voted',
      together: 'All together',
      myAnswer: 'You selected',
      followed: 'Followed',
    },
    submitForm: {
      maxSelectableInfo: 'Select up to {{ maxSelectable }} answers',
    },
  },
}
