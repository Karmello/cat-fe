import { FormName, ActionName } from 'utils'

export default (name: FormName) => ({
  type: ActionName.ResetFormState,
  payload: {
    name,
  },
})
