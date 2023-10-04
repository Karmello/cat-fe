import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FormProvider, useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'client/semantic-imports'

import { displaySnackBar, parseApiErrors } from 'client/services'
import { useUpdatePassword } from 'client/api'
import { UpdatePasswordFormValues } from 'client/utils'

import CurrentPasswordInput from './fields/current-password-input'
import NewPasswordInput from './fields/new-password-input'

import globalStyles from 'src/client/styles/globals.module.scss'

const UpdatePasswordForm = () => {
  const { t } = useTranslation()

  const [apiErrors, setApiErrors] = useState(null)

  const { mutateAsync: updatePassword, isLoading: isUpdatingPassword } =
    useUpdatePassword()

  const form = useForm({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues: {
      currentPassword: '',
      newPassword: '',
    },
  })

  const {
    handleSubmit,
    formState: { isDirty },
    reset,
    setError,
  } = form

  const onSubmit = handleSubmit(data => {
    return updatePassword(data).then(
      data => {
        reset()
        if (data?.msg) {
          displaySnackBar(data.msg)
        }
      },
      err => {
        if (err?.valErr) {
          setApiErrors(parseApiErrors(err?.valErr))
        }
      }
    )
  })

  const onClearBtnClick = () => {
    if (!isUpdatingPassword) {
      reset()
      setApiErrors(null)
    }
  }

  useEffect(() => {
    if (apiErrors) {
      Object.keys(apiErrors).forEach((key: keyof UpdatePasswordFormValues) => {
        setError(key, {
          message: t(`apiValidationErrors.${apiErrors[key]}`),
        })
      })
    }
  }, [t, apiErrors, setError])

  return (
    <FormProvider {...form}>
      <Form onSubmit={onSubmit}>
        <CurrentPasswordInput isLoading={isUpdatingPassword} />
        <Divider hidden />
        <NewPasswordInput isLoading={isUpdatingPassword} />
        <Divider section hidden />
        <div className={globalStyles.centered}>
          <Button
            className={globalStyles.primaryBtn}
            type="submit"
            disabled={!isDirty}
            loading={isUpdatingPassword}
          >
            {t('common.buttons.save')}
          </Button>
          <Button
            className={globalStyles.secondaryBtn}
            content={t('common.buttons.clear')}
            disabled={!isDirty || isUpdatingPassword}
            onClick={e => {
              e.preventDefault()
              onClearBtnClick()
            }}
          />
        </div>
      </Form>
    </FormProvider>
  )
}

export default UpdatePasswordForm
