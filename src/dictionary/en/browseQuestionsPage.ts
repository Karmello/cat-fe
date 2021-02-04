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
      watched: 'Watching',
    },
    sort: {
      label: 'Sort by',
      dateCreated: 'Date created',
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
    itemsFoundText: (count: number, username: string, filter: Filter): string => {
      const filterMap = {
        [Filter.All]: 'in total',
        [Filter.Created]: `${username || 'you'} created`,
        [Filter.Answered]: 'you answered',
        [Filter.NotAnswered]: 'you not yet answered',
        [Filter.Watched]: 'you watching',
      }
      return (count === 1 ? 'item ' : 'items ') + filterMap[filter]
    },
    pagination: {
      placeholder: 'Select ...',
      pageNo: (pageNo: number) => `Page #${pageNo}`,
    },
    item: {
      creationDateInfo: (timestamp: number) => `Created ${humanizeDateTime(timestamp)}`,
      answeredTimesInfo: (votes: number) => `, answered ${votes} time${votes !== 1 ? 's' : ''}`,
    },
  },
  buttons: {
    search: 'Search',
    clear: 'Clear',
  },
  loader: 'Searching ...',
}
