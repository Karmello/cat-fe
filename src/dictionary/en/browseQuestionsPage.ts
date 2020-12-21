import { Filter } from 'shared/utils/index'
import { humanizeDateTime } from 'client/helpers/index'

export default {
  header: 'Browse questions',
  fields: {
    filter: {
      all: 'All',
      created: 'Created',
      answered: 'Answered',
      notAnswered: 'Not yet answered',
      watched: 'Watched',
    },
    sort: {
      dateCreated: 'Date created',
      mostPopular: 'Most popular',
    },
    keywords: 'Keywords',
    mustInclude: {
      label: 'Must include',
      options: {
        all: 'All',
        any: 'Any',
      },
    },
  },
  list: {
    itemsFoundText: (count: number, username: string, filter: Filter): string => {
      const filterMap = {
        [Filter.All]: 'in total',
        [Filter.Created]: `${username || 'you'} created`,
        [Filter.Answered]: 'you answered',
        [Filter.NotAnswered]: 'you not yet answered',
        [Filter.Watched]: 'you watching',
      }
      return (count > 1 ? 'items ' : 'item ') + filterMap[filter]
    },
    pagination: {
      placeholder: 'Select ...',
      pageNo: (pageNo: number) => `Page #${pageNo}`,
    },
    item: {
      creationDateInfo: (timestamp: number) => `Created ${humanizeDateTime(timestamp)}`,
      answeredTimesInfo: (votes: number) => `Answered ${votes} time${votes !== 1 ? 's' : ''}`,
    },
  },
  buttons: {
    search: 'Search',
  },
  loader: 'Searching ...',
  info: {
    keywords:
      'To make your search more accurate, you can provide space separated keywords and choose to expect either all of them or at least one to be a part of question.',
  },
}
