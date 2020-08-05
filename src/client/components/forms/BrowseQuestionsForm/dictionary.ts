import { SortBy, Filter } from 'utils/index'

export default {
  title: 'Search',
  subheader: 'Type in a few keywords separated by space.',
  form: {
    keywords: {
      label: 'Keywords',
    },
    filter: {
      label: 'Filter',
      options: [
        { value: Filter.All, label: 'Show all' },
        { value: Filter.CreatedByYou, label: 'Show yours' },
        { value: Filter.EditedByYou, label: 'Show answered by you' },
      ],
    },
    sortBy: {
      label: 'Sort by',
      options: [
        { value: SortBy.DateCreated, label: 'Date created' },
        { value: SortBy.UsersAnswered, label: 'Users answered' },
      ],
    },
  },
  buttons: {
    top25: 'Top 25',
    youCreated: 'You created',
    youAnswered: 'You answered',
    reset: 'Reset form',
    submit: 'Search',
  },
}
