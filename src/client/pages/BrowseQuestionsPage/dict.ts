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
      total: '{{ count }} in total',
      pagination: {
        placeholder: 'select ...',
        pageNo: 'Page #{{ pageNo }}',
      },
    },
    buttons: {
      createdBy: 'Created by {{ username }}',
    },
    message:
      'When filtering by categories, a survey will need to be of at least one of selected categories to show up in the list. When searching by text, content of both question and its options will be checked.',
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
      total: 'Znaleziono {{ count }}',
      pagination: {
        placeholder: 'wybierz ...',
        pageNo: 'Strona #{{ pageNo }}',
      },
    },
    buttons: {
      createdBy: 'Utworzone przez {{ username }}',
    },
    message:
      'Filtrując przez kategorie, wyświetlone zostaną ankiety, które należą do przynajmniej jednej z wybranych przez ciebie kategorii. Tekst wyszukiwany jest zarówno w treści pytania jak i w odpowiedziach.',
  },
}
