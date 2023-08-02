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
        placeholder: '...',
        noResultsMessage: 'Lista pusta',
      },
      search: {
        label: 'Search for words or exact phrase ("")',
        placeholder: '...',
      },
    },
    list: {
      total: 'Znaleziono',
      pagination: {
        placeholder: 'Wybierz ...',
        pageNo: 'Strona #{{ pageNo }}',
      },
    },
    buttons: {
      search: 'Szukaj',
      clear: 'Wyczyść',
      createdBy: 'Utworzone przez {{ username }}',
    },
  },
}
