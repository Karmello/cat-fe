import { FormName, ActionName, TBrowseQuestionsFormValues } from 'utils'

export default (name: FormName, values: TBrowseQuestionsFormValues) => ({
  type: ActionName.StoreFormState,
  payload: {
    name,
    values,
  },
})
