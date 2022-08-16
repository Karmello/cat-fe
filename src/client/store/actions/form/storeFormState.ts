import {
  FormName,
  ActionName,
  AuthenticationFormValues,
  BrowseQuestionsFormValues,
} from 'client/utils'

export default (
  name: FormName,
  values: AuthenticationFormValues | BrowseQuestionsFormValues
) => ({
  type: ActionName.StoreFormState,
  payload: {
    name,
    values,
  },
})
