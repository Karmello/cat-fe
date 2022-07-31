import { FormName, ActionName, TBrowseQuestionsFormValues } from 'client/utils'

export default (name: FormName, values: TBrowseQuestionsFormValues) => ({
  type: ActionName.StoreFormState,
  payload: {
    name,
    values,
  },
})
