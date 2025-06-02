import { useTranslation } from 'react-i18next'

import { useSnackBar } from '@karmello/ui-bb'
import { LoginForm as WABBLoginForm } from '@karmello/wa-bb'

import {
  ApiUrlPath,
  Filter,
  IUser,
  PASSWORD_MAX_LENGTH,
  USERNAME_MAX_LENGTH,
  X_AUTH_TOKEN,
} from 'cat-shared/utils'

import {
  getLocalLastUserConfig,
  setLocalAuthUser,
  startUserSocket,
} from 'client/services'

import { useAppContext, usePageStateContext, usePage } from 'client/hooks'
import { DEFAULT_LANG, DEFAULT_THEME, FormName } from 'client/utils'

export const LoginForm = () => {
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

  return (
    <WABBLoginForm
      url={`/api${ApiUrlPath.AuthenticateUser}`}
      token={{ name: X_AUTH_TOKEN }}
      usernameMaxLength={USERNAME_MAX_LENGTH}
      passwordMaxLength={PASSWORD_MAX_LENGTH}
      handleForgotPassBtnClick={() => {
        setAuthForm(FormName.RecoverPasswordForm)
        window.scrollTo(0, 0)
      }}
      onSuccess={({ body, token }) => {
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
      }}
      onError={(err: object) => {
        if (err && 'error' in err) {
          displayError(err.error as string)
        }
      }}
    />
  )
}
