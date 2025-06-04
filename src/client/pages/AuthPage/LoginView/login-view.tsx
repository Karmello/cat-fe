import { useTranslation } from 'react-i18next'

import { useSnackBar } from '@karmello/ui-bb'
import { LoginForm, useAuthenticateUser } from '@karmello/wa-bb'

import {
  getLocalLastUserConfig,
  setLocalAuthUser,
  startUserSocket,
} from 'client/services'

import { ApiUrlPath, Filter, IUser, X_AUTH_TOKEN } from 'cat-shared/utils'
import { useAppContext, usePageStateContext, usePage } from 'client/hooks'
import { DEFAULT_LANG, DEFAULT_THEME, FormName } from 'client/utils'

export const LoginView = () => {
  const { i18n } = useTranslation('cat')

  const { setAuthUser } = useAppContext()

  const {
    setBrowseQuestionsPageState,
    redirectQuestionId,
    setRedirectQuestionId,
    setAuthForm,
    setRandomizerCategory,
  } = usePageStateContext()

  const { navigateTo } = usePage()
  const { displayError } = useSnackBar()

  const { mutateAsync: authenticate, isPending: isAuthenticating } = useAuthenticateUser({
    url: `/api${ApiUrlPath.AuthenticateUser}`,
    headers: {},
    onSuccess: ({ body, token }) => {
      const { user } = body as { user: IUser }

      const lastUserConfig = getLocalLastUserConfig()
      const html = document.querySelector('html')
      html.setAttribute('data-theme', lastUserConfig?.theme || DEFAULT_THEME)
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)

      if (user.config.confirmed) {
        setBrowseQuestionsPageState(state => ({ ...state, filter: Filter.Answered }))
      }

      setAuthUser(user)
      setLocalAuthUser({ id: user._id.toString(), token })
      startUserSocket(user._id.toString())
      setRandomizerCategory('any')

      if (redirectQuestionId) {
        navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
        setRedirectQuestionId(null)
      } else {
        navigateTo({ path: '/home' })
      }
    },
    onError: (err: object) => {
      if (err && 'error' in err) {
        displayError(err.error as string)
      }
    },
  })

  return (
    <LoginForm
      handleSubmit={formContext => {
        authenticate({ credentials: formContext.getValues() })
      }}
      handleForgotPassBtnClick={() => {
        setAuthForm(FormName.RecoverPasswordForm)
        window.scrollTo(0, 0)
      }}
    />
  )
}
