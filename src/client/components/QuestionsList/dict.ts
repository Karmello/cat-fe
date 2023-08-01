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
}
