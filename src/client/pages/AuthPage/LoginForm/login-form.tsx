import { FormProvider, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { isEmpty } from 'lodash'

import { Form } from 'client/semantic-imports'
import { Filter } from 'atw-shared/utils'
import { useAuthenticateUser } from 'client/api'
import { getLocalLastUserConfig, startUserSocket, displaySnackBar } from 'client/services'
import { useAppContext, usePage } from 'client/hooks'
import { AppButton, AppDivider, AppParagraph } from 'client/ui-building-blocks'

import {
  DEFAULT_LANG,
  DEFAULT_THEME,
  FormName,
  AuthenticationFormValues,
} from 'client/utils'

import UsernameInput from './fields/username-input'
import PasswordInput from './fields/password-input'

type Props = {
  setActiveForm: (name: FormName) => void
}

const LoginForm = ({ setActiveForm }: Props) => {
  const { t, i18n } = useTranslation()

  const {
    setBrowseQuestionsPageState,
    setAuthUser,
    redirectQuestionId,
    setRedirectQuestionId,
  } = useAppContext()

  const { navigateTo } = usePage()

  const { mutateAsync: authenticate, isLoading: isAuthenticating } = useAuthenticateUser({
    authType: 'CREDENTIALS',
    onSuccess: data => {
      const lastUserConfig = getLocalLastUserConfig()
      const html = document.querySelector('html')
      html.setAttribute('data-theme', lastUserConfig?.theme || DEFAULT_THEME)
      i18n.changeLanguage(lastUserConfig?.lang || DEFAULT_LANG)

      if (data.user.config.confirmed) {
        setBrowseQuestionsPageState(state => ({ ...state, tabKey: Filter.NotAnswered }))
      }

      setAuthUser(data.user)
      startUserSocket(data.user._id.toString())

      if (redirectQuestionId) {
        navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
        setRedirectQuestionId(null)
      } else {
        navigateTo({ path: '/home' })
      }
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const form = useForm<AuthenticationFormValues>({
    mode: 'onChange',
    defaultValues: {
      username: '',
      password: '',
    },
  })

  const {
    handleSubmit,
    setValue,
    formState: { errors, isDirty },
  } = form

  const onClearClick = () => {
    setValue('username', '', { shouldDirty: true, shouldValidate: true })
    setValue('password', '', { shouldDirty: true, shouldValidate: true })
  }

  const onForgotPasswordClick = () => {
    setActiveForm(FormName.RecoverPasswordForm)
    window.scrollTo(0, 0)
  }

  const onRegisterClick = () => {
    setActiveForm(FormName.RegistrationForm)
    window.scrollTo(0, 0)
  }

  const onSubmit = handleSubmit(async data => {
    return authenticate({
      credentials: data,
    }).catch(() => null)
  })

  return (
    <FormProvider {...form}>
      <Form onSubmit={onSubmit}>
        <UsernameInput isLoading={isAuthenticating} />
        <AppDivider />
        <PasswordInput isLoading={isAuthenticating} />
        <AppDivider size="large" />
        <AppButton
          text={t('common.buttons.submit')}
          type="submit"
          loading={isAuthenticating}
          disabled={!isDirty || !isEmpty(errors)}
          fullWidth
          centered
        />
        <AppDivider size="small" />
        <AppButton
          variant="tertiary"
          text={t('common.buttons.clear')}
          disabled={isAuthenticating || !isDirty}
          fullWidth
          centered
          onClick={onClearClick}
        />
        <AppDivider size="extra_large" border />
        <AppButton
          variant="secondary"
          text={t('authPage.login.forgotPassword')}
          disabled={isAuthenticating}
          onClick={onForgotPasswordClick}
          centered
          size="small"
        />
        <AppDivider size="large" />
        <AppParagraph
          text={t('authPage.login.dontHaveAnAccount')}
          centered
          size="small"
        />
        <AppDivider size="small" />
        <AppButton
          variant="secondary"
          text={t('authPage.login.register')}
          disabled={isAuthenticating}
          onClick={onRegisterClick}
          centered
          size="small"
        />
      </Form>
    </FormProvider>
  )
}

export default LoginForm
