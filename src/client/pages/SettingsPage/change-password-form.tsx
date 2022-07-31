import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Formik } from 'formik'
import { Form, Loader, Button, Divider } from 'semantic-ui-react'

import { PASSWORD_MIN_LENGTH, PASSWORD_MAX_LENGTH } from 'atw-shared/utils'
import { UpdatePasswordFormValues, AppSnackBarType } from 'client/utils'
import { MyDivider } from 'client/components'
import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
} from 'client/validation'
import { handleError, getHandleApiErrorMethod } from 'client/helpers'
import { updatePasswordRequest } from 'client/http'
import { toggleSnackBar } from 'client/store/actions'
import dict from 'client/dictionary'

const initialValues = {
  currentPassword: '',
  newPassword: '',
}

let _setErrors

const ChangePasswordForm = () => {
  //
  const dispatch = useDispatch()
  const [apiErrors, setApiErrors] = useState(null)

  useEffect(() => {
    if (apiErrors) _setErrors(apiErrors)
  }, [apiErrors])

  const onSubmit = (values: UpdatePasswordFormValues, { resetForm }) =>
    updatePasswordRequest(values)
      .then(() => {
        resetForm(initialValues)
        dispatch(
          toggleSnackBar(
            AppSnackBarType.Success,
            dict.settingsPage.password.messages.saved
          )
        )
      })
      .catch(getHandleApiErrorMethod(setApiErrors))

  return (
    <Formik
      initialValues={initialValues}
      initialErrors={initialValues}
      onSubmit={onSubmit}
      validateOnChange={false}
      validateOnBlur={false}
    >
      {formik => {
        //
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
        } = formik

        _setErrors = setErrors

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
              {dict.settingsPage.loader}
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
                label={dict.settingsPage.password.fields.currentPassword}
                value={values.currentPassword}
                onChange={onCurrentPasswordChange}
                disabled={isSubmitting}
                autoComplete="off"
                error={handleError(errors, 'currentPassword')}
                maxLength={PASSWORD_MAX_LENGTH}
              />
              <MyDivider />
              <Form.Input
                name="newPassword"
                type="password"
                label={dict.settingsPage.password.fields.newPassword}
                placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
                value={values.newPassword}
                onChange={onNewPasswordChange}
                disabled={isSubmitting}
                autoComplete="off"
                error={handleError(errors, 'newPassword')}
                maxLength={PASSWORD_MAX_LENGTH}
              />
              <Divider section />
              <Button.Group floated="right">
                <Button
                  basic
                  color="blue"
                  content={dict.settingsPage.buttons.reset}
                  onClick={e => {
                    e.preventDefault()
                    onClearBtnClick()
                  }}
                />
                <Button type="submit" color="blue">
                  {dict.settingsPage.buttons.save}
                </Button>
              </Button.Group>
            </Form>
          </>
        )
      }}
    </Formik>
  )
}

export default ChangePasswordForm
