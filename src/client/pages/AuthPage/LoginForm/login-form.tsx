import { useTranslation } from 'react-i18next'

import {
  Form,
  FormFields,
  FormField,
  FlexContainer,
  Button,
  Divider,
  useSnackBar,
} from '@karmello/ui-bb'

import { Filter, PASSWORD_MAX_LENGTH, USERNAME_MAX_LENGTH } from 'cat-shared/utils'
import { getLocalLastUserConfig, startUserSocket } from 'client/services'
import { useAppContext, usePageStateContext, usePage } from 'client/hooks'
import { useAuthenticateUser } from 'client/api'
import { DEFAULT_LANG, DEFAULT_THEME, FormName } from 'client/utils'

const LoginForm = () => {
  const { t, i18n } = useTranslation('cat')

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

  const { mutateAsync: authenticate, isLoading: isAuthenticating } = useAuthenticateUser({
    authType: 'CREDENTIALS',
    onSuccess: data => {
      const lastUserConfig = getLocalLastUserConfig()
      const html = document.querySelector('html')
      html.setAttribute('data-theme', lastUserConfig?.theme || DEFAULT_THEME)
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)

      if (data.user.config.confirmed) {
        setBrowseQuestionsPageState(state => ({ ...state, filter: Filter.Answered }))
      }

      setAuthUser(data.user)
      startUserSocket(data.user._id.toString())
      setRandomizerCategory('any')

      if (redirectQuestionId) {
        navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
        setRedirectQuestionId(null)
      } else {
        navigateTo({ path: '/home' })
      }
    },
    onError: err => {
      if (err) {
        displayError(err.error)
      }
    },
  })

  const onSubmit = ({ getValues }) => {
    authenticate({ credentials: getValues() }).catch(() => null)
  }

  const onForgotPasswordClick = () => {
    setAuthForm(FormName.RecoverPasswordForm)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Form
        config={{ defaultValues: { username: '', password: '' } }}
        handleSubmit={onSubmit}
        loading={isAuthenticating}
      >
        {({ formContext: { reset }, loading }) => {
          return (
            <>
              <FormFields>
                <FormField
                  name="username"
                  label={t('common.username.label')}
                  inputProps={{ width: '100%', maxLength: USERNAME_MAX_LENGTH }}
                  disabled={loading}
                  validation={{ required: true }}
                />
                <FormField
                  name="password"
                  label={t('common.password.password')}
                  inputProps={{
                    width: '100%',
                    type: 'password',
                    maxLength: PASSWORD_MAX_LENGTH,
                  }}
                  disabled={loading}
                  validation={{ required: true }}
                />
              </FormFields>
              <Divider size="l" micro hidden />
              <FlexContainer rowGapSize="xs" columnGapSize="xs" verticalOnMobile>
                <Button color="info" type="submit" loading={loading}>
                  {t('common.buttons.login')}
                </Button>
                <Button simple disabled={loading} onClick={() => reset()}>
                  {t('common.buttons.clear')}
                </Button>
              </FlexContainer>
            </>
          )
        }}
      </Form>
      <Divider size="s" hidden />
      <Divider size="s" />
      <FlexContainer style={{ justifyContent: 'center' }}>
        <Button
          size="s"
          color="warning"
          disabled={isAuthenticating}
          onClick={onForgotPasswordClick}
        >
          {t('authPage.login.forgotPassword')}
        </Button>
      </FlexContainer>
    </>
  )
}

export default LoginForm
