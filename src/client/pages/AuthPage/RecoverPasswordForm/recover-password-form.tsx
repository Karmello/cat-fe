import { useTranslation } from 'react-i18next'
import isEmpty from 'lodash/isEmpty'

import {
  EMAIL_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  ValidationErrorCode,
} from 'cat-shared/utils'

import {
  Button,
  Divider,
  FlexContainer,
  Form,
  FormFields,
  FormField,
} from '@karmello/ui-bb'
import { FormName, RecoverPasswordFormValues } from 'client/utils'
import { useAppContext, usePageStateContext } from 'client/hooks'
import { useGetRecoveryLink, useRecoverPassword } from 'client/api'

import {
  startRecoverEmailSocket,
  killRecoverEmailSocket,
  displaySnackBar,
  displayFormValidationError,
} from 'client/services'

const RecoverPasswordForm = () => {
  const { t } = useTranslation('cat')
  const { recoverPassToken, setRecoverPassToken } = useAppContext()
  const { setAuthForm } = usePageStateContext()

  const {
    mutateAsync: getRecoveryLink,
    isLoading: isGettingRecoveryLink,
    isSuccess: getRecoveryLinkSuccess,
  } = useGetRecoveryLink()

  const { mutateAsync: recoverPassword, isLoading: isRecoveringPassword } =
    useRecoverPassword()

  const handleGetRecoveryLink = (values: RecoverPasswordFormValues) => {
    return getRecoveryLink(values).then(data => {
      startRecoverEmailSocket(values.email, setRecoverPassToken)
      if (data?.msg) {
        displaySnackBar(data.msg)
      }
    })
  }

  const handleRecoverPassword = (formValues: RecoverPasswordFormValues) => {
    return recoverPassword({ formValues, token: recoverPassToken }).then(data => {
      setRecoverPassToken('')
      setAuthForm(FormName.AuthenticationForm)
      if (data?.msg) {
        displaySnackBar(data.msg)
      }
    })
  }

  const onCloseClick = () => {
    killRecoverEmailSocket()
    setRecoverPassToken('')
    setAuthForm(FormName.AuthenticationForm)
    window.scrollTo(0, 0)
  }

  const handleApiError = err => {
    if (err?.valErr) {
      Object.keys(err.valErr).forEach(fieldName => {
        displayFormValidationError(
          fieldName,
          null,
          err.valErr[fieldName].message as ValidationErrorCode
        )
      })
    }
  }

  return (
    <Form
      config={{ defaultValues: { email: '', newPassword: '' } }}
      handleSubmit={form => {
        const data = form.getValues() as RecoverPasswordFormValues
        !recoverPassToken
          ? handleGetRecoveryLink(data).catch(handleApiError)
          : handleRecoverPassword(data).catch(handleApiError)
      }}
      loading={isGettingRecoveryLink || isRecoveringPassword}
    >
      {({
        formContext: {
          reset,
          formState: { isDirty, errors },
        },
        loading,
      }) => {
        const isNewPasswordFieldDisabled =
          loading || !recoverPassToken || !getRecoveryLinkSuccess

        return (
          <>
            <FormFields>
              <FormField
                name="email"
                label={t('common.email.label')}
                inputProps={{
                  width: '100%',
                  placeholder: t('common.email.placeholder'),
                  maxLength: EMAIL_MAX_LENGTH,
                }}
                validation={{ required: true, type: 'email' }}
                disabled={loading || getRecoveryLinkSuccess}
              />
              <FormField
                name="newPassword"
                label={t('common.password.newPassword')}
                inputProps={{
                  width: '100%',
                  placeholder: `${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`,
                  maxLength: PASSWORD_MAX_LENGTH,
                }}
                validation={
                  !isNewPasswordFieldDisabled
                    ? {
                        required: true,
                        minLength: PASSWORD_MIN_LENGTH,
                        maxLength: PASSWORD_MAX_LENGTH,
                      }
                    : undefined
                }
                disabled={isNewPasswordFieldDisabled}
              />
            </FormFields>
            <Divider size="l" micro hidden />
            <FlexContainer rowGapSize="xs" columnGapSize="xs" verticalOnMobile>
              <Button
                color="info"
                loading={loading}
                disabled={
                  !isDirty ||
                  !isEmpty(errors) ||
                  (!recoverPassToken && getRecoveryLinkSuccess)
                }
                type="submit"
              >
                {recoverPassToken
                  ? t('common.buttons.update')
                  : t('common.buttons.recover')}
              </Button>
              <Button
                simple
                onClick={() => reset()}
                disabled={
                  loading || !isDirty || (!recoverPassToken && getRecoveryLinkSuccess)
                }
                type="reset"
              >
                {t('common.buttons.clear')}
              </Button>
            </FlexContainer>
            <Divider size="s" hidden />
            <Divider size="s" />
            <Button
              color="transparent"
              size="s"
              disabled={loading}
              onClick={onCloseClick}
              icon={{ position: 'left', iconProps: { name: 'CHEVRON_LEFT' } }}
            >
              {t('common.buttons.back')}
            </Button>
          </>
        )
      }}
    </Form>
  )
}

export default RecoverPasswordForm
