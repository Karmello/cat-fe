import { Lang, Filter } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Browse questions',
    fields: {
      filter: {
        [Filter.All]: 'Questions',
        [Filter.Created]: 'My questions',
        [Filter.Answered]: 'How I voted',
        [Filter.NotAnswered]: 'To be answered',
        [Filter.Followed]: 'My follows',
      },
      sort: {
        label: 'Display first',
        dateCreated: 'Latest questions',
        dateAnswered: '',
        mostPopular: 'Most answered questions',
      },
      search: {
        label: 'Search for words or exact phrase ("")',
        placeholder: '...',
      },
    },
    list: {
      pagination: {
        placeholder: 'Select ...',
        pageNo: 'Page #{{ pageNo }}',
      },
    },
    buttons: {
      search: 'Search',
      clear: 'Clear',
    },
    loader: 'Searching ...',
  },
}
