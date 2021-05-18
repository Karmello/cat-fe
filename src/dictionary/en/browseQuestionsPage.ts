import { Filter } from 'shared/utils/index'
import { passedSince, timestampToDateTime } from 'client/helpers/index'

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
    itemsFoundText: (count: number, username: string, filter: Filter): string => {
      const filterMap = {
        [Filter.All]: 'in total',
        [Filter.Created]: `${username || 'you'} created`,
        [Filter.Answered]: 'you answered',
        [Filter.NotAnswered]: 'you not yet answered',
        [Filter.Followed]: 'you following',
      }
      return (count === 1 ? 'item ' : 'items ') + filterMap[filter]
    },
    pagination: {
      placeholder: 'Select ...',
      pageNo: (pageNo: number) => `Page #${pageNo}`,
    },
    item: {
      creationDateInfo: (timestamp: number): string => {
        const [date, time] = timestampToDateTime(timestamp).split(' ')
        return `Created on ${date} at ${time} (${passedSince(timestamp)})`
      },
      answeredTimesInfo: (votes: number) => `Answered ${votes} time${votes !== 1 ? 's' : ''}`,
    },
  },
  buttons: {
    search: 'Search',
    clear: 'Clear',
  },
  loader: 'Searching ...',
}
