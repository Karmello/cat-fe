import { useSnackBar } from '@karmello/ui-bb'
import { LoginForm, useAuthenticateUser } from '@karmello/wa-bb'

import { ApiUrlPath, IUser, X_AUTH_TOKEN } from 'cat-shared/utils'
import { usePageStateContext, usePage, useAuthHelpers } from 'client/hooks'
import { FormName } from 'client/utils'

export const LoginView = () => {
  const { redirectQuestionId, setRedirectQuestionId, setAuthForm } = usePageStateContext()

  const { navigateTo } = usePage()
  const { displayError } = useSnackBar()
  const { handleAuthSuccess } = useAuthHelpers()

  const { mutateAsync: authenticate, isPending: isAuthenticating } = useAuthenticateUser(
    `/api${ApiUrlPath.AuthenticateUser}`
  )

  return (
    <LoginForm
      handleSubmit={formContext => {
        authenticate({
          credentials: formContext.getValues(),
          token: { name: X_AUTH_TOKEN },
        })
          .then(({ body, token }) => {
            const { user } = body as { user: IUser }
            handleAuthSuccess(user, token)
            if (redirectQuestionId) {
              navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
              setRedirectQuestionId(null)
            } else {
              navigateTo({ path: '/home' })
            }
          })
          .catch(err => {
            displayError(err.error)
          })
      }}
      loading={isAuthenticating}
      handleForgotPassBtnClick={() => {
        setAuthForm(FormName.RecoverPasswordForm)
        window.scrollTo(0, 0)
      }}
    />
  )
}
