import { FormName, ActionName } from 'utils/index'

export default (name: FormName) => ({
  type: ActionName.ResetFormState,
  payload: {
    name,
  },
})
