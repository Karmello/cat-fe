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
    keywords: {
      label: 'Filter',
      placeholder: 'Separate words with space',
    },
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
  },
  buttons: {
    search: 'Search',
    clear: 'Clear',
  },
  loader: 'Searching ...',
}
