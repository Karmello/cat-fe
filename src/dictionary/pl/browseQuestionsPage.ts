import { passedSince } from 'client/helpers/index'

export default {
  header: 'Baza ankiet',
  fields: {
    filter: {
      all: 'Wszystkie',
      created: 'Dodane',
      answered: 'Z odpowiedzią',
      notAnswered: 'Oczekujące',
      followed: 'Obserwowane',
    },
    sort: {
      label: 'Sortuj według',
      dateCreated: 'Data utworzenia',
      dateAnswered: 'Data odpowiedzi',
      mostPopular: 'Popularność',
    },
    keywords: 'Słowa w tytule (oddziel spacją)',
    mustInclude: {
      label: 'Powinny wystąpić',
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
    item: {
      creationDateInfo: (timestamp: number): string => `Utworzono ${passedSince(timestamp)}`,
      answeredTimesInfo: (votes: number) => `Odpowiedziano ${votes} raz${votes !== 1 ? 'y' : ''}`,
    },
  },
  buttons: {
    search: 'Szukaj',
    clear: 'Wyczyść',
  },
  loader: 'Trwa wyszukiwanie ...',
}
