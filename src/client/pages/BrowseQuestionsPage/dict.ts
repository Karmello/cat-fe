import { Lang, Filter } from 'cat-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Question browser',
    fields: {
      filter: {
        [Filter.All]: 'All questions',
        [Filter.Created]: 'My questions',
        [Filter.Answered]: 'Submitted',
        [Filter.NotAnswered]: 'Waiting',
        [Filter.Followed]: 'My follows',
      },
      categories: {
        label: 'Categories',
        placeholder: 'select ...',
      },
      search: {
        label: 'Text',
        placeholder: 'word_a word_b   or   "exact phrase"',
      },
    },
    list: {
      total: '{{ count }} in total',
    },
    buttons: {
      createdBy: 'Created by {{ username }}',
    },
    messages: [
      '- when filtering by categories, a question will need to be of at least one of selected categories to show up in the list',
      '- when searching by text, content of both - question title as well as its options - will be checked',
    ],
  },
}
