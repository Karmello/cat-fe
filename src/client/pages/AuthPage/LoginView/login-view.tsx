import { useSnackBar } from '@karmello/ui-bb'
import { LoginForm, useMakeRequest } from '@karmello/wa-bb'

import { ApiUrlPath, IUser, X_AUTH_TOKEN } from 'cat-shared/utils'
import { usePageStateContext, usePage, useAuthHelpers } from 'client/hooks'
import { FormName } from 'client/utils'

export const LoginView = () => {
  const { redirectQuestionId, setRedirectQuestionId, setAuthForm } = usePageStateContext()

  const { navigateTo } = usePage()
  const { displayError } = useSnackBar()
  const { handleAuthSuccess } = useAuthHelpers()

  const { makeRequest, isRequestPending } = useMakeRequest()

  return (
    <LoginForm
      handleSubmit={async formContext =>
        makeRequest({
          url: `/api${ApiUrlPath.AuthenticateUser}`,
          method: 'POST',
          body: formContext.getValues(),
        })
      }
      onSuccess={async res => {
        if (redirectQuestionId) {
          navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
          setRedirectQuestionId(null)
        } else {
          navigateTo({ path: '/home' })
        }
        const body: { user: IUser } = await res.json()
        handleAuthSuccess(body.user, res.headers.get(X_AUTH_TOKEN))
      }}
      onError={async res => {
        const err = await res.json()
        if ('error' in err) {
          displayError(err.error)
        }
      }}
      loading={isRequestPending}
      handleForgotPassBtnClick={() => {
        setAuthForm(FormName.RecoverPasswordForm)
        window.scrollTo(0, 0)
      }}
    />
  )
}
