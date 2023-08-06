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
        placeholder: 'select ...',
        noResultsMessage: 'Nothing to display',
      },
      search: {
        label: 'Text',
        placeholder: 'word_a word_b   or   "exact phrase"',
      },
    },
    list: {
      total: 'Total',
      pagination: {
        placeholder: 'select ...',
        pageNo: 'Page #{{ pageNo }}',
      },
    },
    buttons: {
      createdBy: 'Created by {{ username }}',
    },
  },
  [Lang.PL]: {
    header: 'Przeglądaj ankiety',
    fields: {
      filter: {
        [Filter.All]: 'Wszystkie',
        [Filter.Created]: 'Moje',
        [Filter.Answered]: 'Zagłosowałem',
        [Filter.NotAnswered]: 'Oczekujące',
        [Filter.Followed]: 'Obserwowane',
        [Filter.Terminated]: 'Zakończone',
      },
      categories: {
        label: 'Kategorie',
        placeholder: 'wybierz ...',
        noResultsMessage: 'Pusto',
      },
      search: {
        label: 'Tekst',
        placeholder: 'słowo_a słowo_b   lub   "dokładna fraza"',
      },
    },
    list: {
      total: 'Znaleziono',
      pagination: {
        placeholder: 'wybierz ...',
        pageNo: 'Strona #{{ pageNo }}',
      },
    },
    buttons: {
      createdBy: 'Utworzone przez {{ username }}',
    },
  },
}
