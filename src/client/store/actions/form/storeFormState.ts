import { FormName, ActionName, BrowseQuestionsFormValues } from 'client/utils'

export default (name: FormName, values: BrowseQuestionsFormValues) => ({
  type: ActionName.StoreFormState,
  payload: {
    name,
    values,
  },
})
