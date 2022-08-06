import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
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
      creationDateInfo: 'Created {{ timePassed }}',
      numOfVotesInfo: 'Answered {{ numOfVotes }}x',
      together: 'All together',
    },
    submitForm: {
      maxSelectableInfo: 'Select up to {{ maxSelectable }} answers',
    },
  },
}
