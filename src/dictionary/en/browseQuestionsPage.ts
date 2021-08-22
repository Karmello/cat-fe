import { passedSince } from 'client/helpers/index'

export default {
  header: 'Browse questions',
  fields: {
    filter: {
      all: 'All',
      created: 'You created',
      answered: 'You answered',
      notAnswered: 'You not answered',
      followed: 'You following',
    },
    sort: {
      label: 'Sort by',
      dateCreated: 'Date created',
      dateAnswered: 'Date answered',
      mostPopular: 'Most popular',
    },
    keywords: 'Filter by phrase(s)',
    mustInclude: {
      label: 'Must include',
      options: {
        all: 'All',
        any: 'Any',
      },
    },
  },
  list: {
    found: 'Found',
    pagination: {
      placeholder: 'Select ...',
      pageNo: (pageNo: number) => `Page #${pageNo}`,
    },
    item: {
      creationDateInfo: (timestamp: number): string => `Created ${passedSince(timestamp)}`,
      answeredTimesInfo: (votes: number) => `Answered ${votes} time${votes !== 1 ? 's' : ''}`,
    },
  },
  buttons: {
    search: 'Search',
    clear: 'Clear',
  },
  loader: 'Searching ...',
}
