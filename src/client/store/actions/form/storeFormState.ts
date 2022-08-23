import {
  FormName,
  ActionName,
  AuthenticationFormValues,
  BrowseQuestionsFormValues,
  RegisterFormValues,
} from 'client/utils'

export default (
  name: FormName,
  values: AuthenticationFormValues | BrowseQuestionsFormValues | RegisterFormValues
) => ({
  type: ActionName.StoreFormState,
  payload: {
    name,
    values,
  },
})
