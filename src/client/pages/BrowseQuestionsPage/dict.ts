import { Lang, Filter } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Browse surveys',
    fields: {
      filter: {
        [Filter.All]: 'Questions',
        [Filter.Created]: 'My surveys',
        [Filter.Answered]: 'Participated in',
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
      refresh: 'Refresh',
    },
    loader: 'Searching ...',
  },
}
