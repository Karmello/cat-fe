import { ActionName } from 'client/utils'

type Args = {
  userId: string
  username: string
}

export default (args: Args | null) => ({
  type: ActionName.SetBrowseQuestionsUserFilter,
  payload: args,
})
