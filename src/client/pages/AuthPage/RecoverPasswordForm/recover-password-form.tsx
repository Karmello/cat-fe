import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'

import {
  EMAIL_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from 'cat-shared/utils'

import {
  Button,
  Divider,
  FlexContainer,
  Form,
  FormFields,
  FormField,
  useSnackBar,
} from '@karmello/ui-bb'

import { FormName, RecoverPasswordFormValues } from 'client/utils'
import { useAppContext, usePageStateContext } from 'client/hooks'
import { useGetRecoveryLink, useRecoverPassword } from 'client/api'
import { startRecoverEmailSocket, killRecoverEmailSocket } from 'client/services'

const RecoverPasswordForm = () => {
  const { t } = useTranslation('cat')
  const { recoverPassToken, setRecoverPassToken } = useAppContext()
  const { setAuthForm } = usePageStateContext()
  const { displaySuccess, displayInfo } = useSnackBar()

  const [apiErrors, setApiErrors] = useState<Record<string, string>>(null)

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
      if (data?.info) {
        displayInfo(data.info)
      }
    })
  }

  const handleRecoverPassword = (formValues: RecoverPasswordFormValues) => {
    return recoverPassword({ formValues, token: recoverPassToken }).then(data => {
      setRecoverPassToken('')
      setAuthForm(FormName.AuthenticationForm)
      if (data?.success) {
        displaySuccess(data.success)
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
    if (err?.errors) {
      setApiErrors(err.errors)
    }
  }

  const handleSubmit = useCallback(
    form => {
      const data = form.getValues() as RecoverPasswordFormValues
      !recoverPassToken
        ? handleGetRecoveryLink(data).catch(handleApiError)
        : handleRecoverPassword(data).catch(handleApiError)
    },
    [recoverPassToken]
  )

  return (
    <Form
      config={{ defaultValues: { email: '', newPassword: '' } }}
      handleSubmit={handleSubmit}
      loading={isGettingRecoveryLink || isRecoveringPassword}
      externalErrors={apiErrors}
    >
      {({ formContext: { resetField }, loading }) => {
        const isNewPasswordFieldDisabled =
          loading || !recoverPassToken || !getRecoveryLinkSuccess

        const onClearClick = () => {
          isNewPasswordFieldDisabled ? resetField('email') : resetField('newPassword')
          setApiErrors(null)
        }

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
                validation={{ required: !getRecoveryLinkSuccess, type: 'email' }}
                disabled={loading || getRecoveryLinkSuccess}
              />
              <FormField
                name="newPassword"
                label={t('common.password.newPassword')}
                inputProps={{
                  width: '100%',
                  placeholder: `${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`,
                  maxLength: PASSWORD_MAX_LENGTH,
                  type: 'password',
                }}
                validation={
                  !isNewPasswordFieldDisabled
                    ? {
                        required: true,
                        type: 'password',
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
                disabled={!recoverPassToken && getRecoveryLinkSuccess}
                type="submit"
              >
                {recoverPassToken
                  ? t('common.buttons.update')
                  : t('common.buttons.recover')}
              </Button>
              <Button
                simple
                onClick={onClearClick}
                disabled={loading || (!recoverPassToken && getRecoveryLinkSuccess)}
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
