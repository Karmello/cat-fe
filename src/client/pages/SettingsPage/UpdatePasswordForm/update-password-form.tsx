import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Form, FormFields, FormField, Button, useSnackBar } from '@karmello/ui-bb'
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from 'cat-shared/utils'
import { useUpdatePassword } from 'client/api'

export const UpdatePasswordForm = () => {
  const { t } = useTranslation('cat')
  const { displaySuccess, displayError } = useSnackBar()

  const [apiErrors, setApiErrors] = useState(null)

  const { mutateAsync: updatePassword, isPending: isUpdatingPassword } =
    useUpdatePassword()

  const handleSubmit = form => {
    const values = form.getValues()
    return updatePassword(values).then(
      data => {
        form.reset()
        displaySuccess(data.success)
      },
      err => {
        if (err.errors) {
          setApiErrors(err.errors)
        } else if (err.error) {
          displayError(err.error)
        }
      }
    )
  }

  return (
    <Form
      config={{ defaultValues: { currentPassword: '', newPassword: '' } }}
      handleSubmit={handleSubmit}
      loading={isUpdatingPassword}
      externalErrors={apiErrors}
      style={{ maxWidth: '350px', margin: '0 auto' }}
    >
      {({
        formContext: {
          formState: { isDirty },
          reset,
        },
        loading,
      }) => {
        const onClearBtnClick = () => {
          reset()
          setApiErrors(null)
        }

        return (
          <>
            <FormFields>
              <FormField
                name="currentPassword"
                label={t('common.password.currentPassword')}
                inputProps={{
                  width: '100%',
                  type: 'password',
                  maxLength: PASSWORD_MAX_LENGTH,
                }}
                validation={{
                  required: true,
                  type: 'password',
                  maxLength: PASSWORD_MAX_LENGTH,
                }}
              />
              <FormField
                name="newPassword"
                label={t('common.password.newPassword')}
                info={t('authPage.register.password.info')}
                inputProps={{
                  width: '100%',
                  type: 'password',
                  placeholder: `${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`,
                  maxLength: PASSWORD_MAX_LENGTH,
                }}
                validation={{
                  required: true,
                  type: 'password',
                  minLength: PASSWORD_MIN_LENGTH,
                  maxLength: PASSWORD_MAX_LENGTH,
                }}
              />
            </FormFields>
            <Button color="info" type="submit" loading={loading} disabled={!isDirty}>
              {t('common.buttons.save')}
            </Button>
            <Button simple disabled={!isDirty || loading} onClick={onClearBtnClick}>
              {t('common.buttons.clear')}
            </Button>
          </>
        )
      }}
    </Form>
  )
}
