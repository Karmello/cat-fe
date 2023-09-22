import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'

import { FormName, RecoverPasswordFormValues } from 'client/utils'
import { parseApiErrors, startRecoverEmailSocket, displaySnackBar } from 'client/services'
import { useAppContext } from 'client/hooks'

import EmailInput from './Fields/email-input'
import NewPasswordInput from './Fields/new-password-input'

import globalStyles from 'src/client/styles/globals.module.scss'
import { useGetRecoveryLink, useRecoverPassword } from 'client/api'

type Props = {
  setActiveForm: (name: FormName) => void
}

const RecoverPasswordForm = ({ setActiveForm }: Props) => {
  const [apiErrors, setApiErrors] = useState(null)

  const { t } = useTranslation()
  const { recoverPassToken, setRecoverPassToken } = useAppContext()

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
      setActiveForm(FormName.AuthenticationForm)
      if (data?.msg) {
        displaySnackBar(data.msg)
      }
    })
  }

  const form = useForm<RecoverPasswordFormValues, undefined, RecoverPasswordFormValues>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues: {
      email: '',
      newPassword: '',
    },
  })

  const { handleSubmit, reset, setError } = form

  const onClearClick = () => {
    reset()
    setApiErrors(null)
  }

  const onCloseClick = () => {
    setRecoverPassToken('')
    setActiveForm(FormName.AuthenticationForm)
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    if (apiErrors) {
      Object.keys(apiErrors).forEach((key: keyof RecoverPasswordFormValues) => {
        setError(key, {
          message: t(`apiValidationErrors.${apiErrors[key]}`),
        })
      })
    }
  }, [t, apiErrors, setError])

  const handleApiError = err => {
    if (err?.valErr) {
      setApiErrors(parseApiErrors(err?.valErr))
    }
  }

  return (
    <Form
      onSubmit={handleSubmit(data => {
        return !recoverPassToken
          ? handleGetRecoveryLink(data).catch(handleApiError)
          : handleRecoverPassword(data).catch(handleApiError)
      })}
    >
      <EmailInput form={form} getRecoveryLinkSuccess={getRecoveryLinkSuccess} />
      <Divider hidden />
      <NewPasswordInput form={form} />
      <Divider hidden />
      <div className={globalStyles.centered}>
        <Button
          type="reset"
          content={t('common.buttons.clear')}
          onClick={onClearClick}
          className={globalStyles.secondaryBtn}
          // disabled={isLoading || !isDirty}
        />
        <Button
          type="submit"
          loading={isGettingRecoveryLink || isRecoveringPassword}
          className={globalStyles.primaryBtn}
        >
          {recoverPassToken ? t('common.buttons.save') : t('common.buttons.submit')}
        </Button>
      </div>
      <Divider hidden />
      <Divider />
      <div className={globalStyles.centered}>
        <Button
          // disabled={isLoading}
          className={globalStyles.secondaryBtn}
          onClick={onCloseClick}
        >
          {t('common.buttons.back')}
        </Button>
      </div>
    </Form>
  )
}

export default RecoverPasswordForm
