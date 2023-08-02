import { Lang, Filter } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    noItemsMsgs: {
      [Filter.All]: 'No one has created any survey yet. Be the first !',
      [Filter.Created]: "You haven't created any surveys yet",
      [Filter.Answered]: "You haven't submitted any surveys yet",
      [Filter.NotAnswered]: 'All surveys answered',
      [Filter.Followed]: "You haven't followed any surveys yet",
      [Filter.Terminated]: "You haven't terminated any surveys yet",
      otherUser: "{{ username }} hasn't created any surveys yet",
    },
  },
  [Lang.PL]: {
    noItemsMsgs: {
      [Filter.All]: 'Żadna ankieta nie została jeszcze utworzona. Bądż pierwszy !',
      [Filter.Created]: 'Nie utworzyłeś jeszcze żadnych ankiet',
      [Filter.Answered]: 'Nie uczestniczyłeś jeszcze w żadnej ankiecie',
      [Filter.NotAnswered]: 'Nie ma ankiet bez twojego głosu',
      [Filter.Followed]: 'Nie obserwujesz żadnych ankiet',
      [Filter.Terminated]: 'Nie masz zakończonych ankiet',
      otherUser: '{{ username }} nie utworzył jeszcze żadnych ankiet',
    },
  },
}
