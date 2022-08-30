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
  type: ActionName.SetFormState,
  payload: {
    name,
    values,
  },
})
