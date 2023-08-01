import { Lang, Filter } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Browse surveys',
    fields: {
      filter: {
        [Filter.All]: 'All surveys',
        [Filter.Created]: 'My surveys',
        [Filter.Answered]: 'Submitted',
        [Filter.NotAnswered]: 'Waiting',
        [Filter.Followed]: 'My follows',
        [Filter.Terminated]: 'Terminated',
      },
      categories: {
        label: 'Categories',
        placeholder: '...',
        noResultsMessage: 'Nothing to display',
      },
      search: {
        label: 'Search for words or exact phrase ("")',
        placeholder: '...',
      },
    },
    list: {
      total: 'Total',
      pagination: {
        placeholder: 'Select ...',
        pageNo: 'Page #{{ pageNo }}',
      },
    },
    buttons: {
      search: 'Search',
      clear: 'Clear',
      createdBy: 'Created by {{ username }}',
    },
    loader: 'Searching ...',
  },
}
