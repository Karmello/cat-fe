export default {
  header: 'Baza ankiet',
  fields: {
    filter: {
      all: 'Wszystkie',
      created: 'Moje',
      answered: 'Zagłosowałem',
      notAnswered: 'Oczekujące',
      followed: 'Obserwuję',
    },
    sort: {
      label: 'Sortuj według',
      dateCreated: 'Data utworzenia',
      dateAnswered: 'Data odpowiedzi',
      mostPopular: 'Popularność',
    },
    keywords: {
      label: 'Filtrowanie',
      placeholder: 'Słowa oddziel spacją',
    },
    mustInclude: {
      label: 'Uwzględnij',
      options: {
        all: 'Wszystkie',
        any: 'Przynajmniej jedno',
      },
    },
  },
  list: {
    found: 'Znaleziono',
    pagination: {
      placeholder: 'Wybierz ...',
      pageNo: (pageNo: number) => `Strona #${pageNo}`,
    },
  },
  buttons: {
    search: 'Szukaj',
    clear: 'Wyczyść',
  },
  loader: 'Trwa wyszukiwanie ...',
}
