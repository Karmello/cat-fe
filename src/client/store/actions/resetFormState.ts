import { FormName, ActionName } from 'client/utils'

export default (name: FormName) => ({
  type: ActionName.ResetFormState,
  payload: {
    name,
  },
})
