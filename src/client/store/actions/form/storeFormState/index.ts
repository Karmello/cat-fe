import { FormName, ActionName, TBrowseQuestionsFormValues } from 'utils/index'

export default (name: FormName, values: TBrowseQuestionsFormValues) => ({
  type: ActionName.StoreFormState,
  payload: {
    name,
    values,
  },
})
