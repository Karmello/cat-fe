import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Formik } from 'formik'
import { Form, Loader, Button, Divider } from 'semantic-ui-react'

import { PASSWORD_MIN_LENGTH, PASSWORD_MAX_LENGTH } from 'atw-shared/utils'
import { UpdatePasswordFormValues } from 'client/utils'
import { handleError } from 'client/helpers'
import { useApiDataMapper, useSnackBar } from 'client/hooks'
import { useUpdatePassword } from 'client/api'

import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
} from 'client/validation'

const ChangePasswordForm = () => {
  const { t } = useTranslation()
  const [apiErrors, setApiErrors] = useState(null)
  const { mutateAsync: updatePassword } = useUpdatePassword()
  const { parseApiErrors } = useApiDataMapper()
  const { displaySnackBar } = useSnackBar()

  const onSubmit = (values: UpdatePasswordFormValues, { resetForm, setSubmitting }) => {
    updatePassword(values).then(
      data => {
        resetForm({})
        if (data?.msg) {
          displaySnackBar(data.msg)
        }
      },
      err => {
        setSubmitting()
        if (err?.valErr) {
          setApiErrors(parseApiErrors(err?.valErr))
        }
      }
    )
  }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', position: 'relative' }}>
      <Formik
        initialValues={{
          currentPassword: '',
          newPassword: '',
        }}
        initialErrors={{
          currentPassword: '',
          newPassword: '',
        }}
        onSubmit={onSubmit}
        validateOnChange={false}
        validateOnBlur={false}
      >
        {formik => {
          const {
            values,
            errors,
            handleSubmit,
            setFieldValue,
            setFieldError,
            isSubmitting,
            isValid,
            resetForm,
            setErrors,
            dirty,
          } = formik

          useEffect(() => {
            if (apiErrors) setErrors(apiErrors)
          }, [apiErrors])

          const onCurrentPasswordChange = (e, { value }) => {
            const err = checkPresence(value)
            setFieldError('currentPassword', err || undefined)
            setFieldValue('currentPassword', value)
          }

          const onNewPasswordChange = (e, { value }) => {
            const err =
              checkPresence(value) ||
              checkAlphaChars(true)(value) ||
              checkMinLength(PASSWORD_MIN_LENGTH)(value) ||
              checkMaxLength(PASSWORD_MAX_LENGTH)(value)
            setFieldError('newPassword', err || undefined)
            setFieldValue('newPassword', value)
          }

          const onClearBtnClick = () => {
            if (!isSubmitting) {
              resetForm()
              setApiErrors(null)
            }
          }

          return (
            <>
              <Loader indeterminate active={isSubmitting}>
                {t('settingsPage.loader')}
              </Loader>
              <Form
                onSubmit={e => {
                  onCurrentPasswordChange(e, { value: values.currentPassword })
                  onNewPasswordChange(e, { value: values.newPassword })
                  if (isValid && !isSubmitting) handleSubmit(e)
                }}
              >
                <Form.Input
                  name="currentPassword"
                  type="password"
                  label={t('settingsPage.password.fields.currentPassword')}
                  value={values.currentPassword}
                  onChange={onCurrentPasswordChange}
                  disabled={isSubmitting}
                  autoComplete="off"
                  error={handleError(errors, 'currentPassword')}
                  maxLength={PASSWORD_MAX_LENGTH}
                />
                <Divider hidden />
                <Form.Input
                  name="newPassword"
                  type="password"
                  label={t('settingsPage.password.fields.newPassword')}
                  placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
                  value={values.newPassword}
                  onChange={onNewPasswordChange}
                  disabled={isSubmitting}
                  autoComplete="off"
                  error={handleError(errors, 'newPassword')}
                  maxLength={PASSWORD_MAX_LENGTH}
                />
                <Divider section />
                <div style={{ textAlign: 'right' }}>
                  <Button.Group>
                    <Button
                      basic
                      color="blue"
                      content={t('settingsPage.buttons.reset')}
                      onClick={e => {
                        e.preventDefault()
                        onClearBtnClick()
                      }}
                    />
                    <Button
                      type="submit"
                      color="blue"
                      disabled={!dirty || !isValid}
                      loading={isSubmitting}
                    >
                      {t('settingsPage.buttons.save')}
                    </Button>
                  </Button.Group>
                </div>
              </Form>
            </>
          )
        }}
      </Formik>
    </div>
  )
}

export default ChangePasswordForm
