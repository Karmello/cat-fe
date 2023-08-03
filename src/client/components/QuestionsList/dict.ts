import { Lang, Filter } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    noItemsMsgs: {
      [Filter.All]: 'No one has created any survey yet. Be the first !',
      [Filter.Created]: "You haven't created any surveys yet",
      [Filter.Answered]: "You haven't submitted any surveys yet",
      [Filter.NotAnswered]: 'No surveys',
      [Filter.Followed]: "You haven't followed any surveys yet",
      [Filter.Terminated]: "You haven't terminated any surveys yet",
      otherUser: "{{ username }} hasn't created any surveys yet",
    },
  },
  [Lang.PL]: {
    noItemsMsgs: {
      [Filter.All]: 'Nikt nie dodał jeszcze żadnej ankiety. Bądź pierwszy !',
      [Filter.Created]: 'Nie utworzyłeś jeszcze żadnej ankiety',
      [Filter.Answered]: 'Nie oddałeś jeszcze głosu w żadnej ankiecie',
      [Filter.NotAnswered]: 'Brak ankiet',
      [Filter.Followed]: 'Nie obserwujesz żadnych ankiet',
      [Filter.Terminated]: 'Nie masz zakończonych ankiet',
      otherUser: '{{ username }} nie utworzył jeszcze żadnych ankiet',
    },
  },
}
