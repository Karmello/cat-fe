import { SortBy } from 'utils/index'

export default {
  title: 'Search',
  subheader: 'Type in a few keywords separated by space.',
  form: {
    keywords: {
      label: 'Keywords',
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
