import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Formik } from 'formik'
import { Form, Button, Loader, Grid, Divider } from 'semantic-ui-react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'

import {
  COUNTRIES,
  USER_MIN_AGE,
  AppEnv,
  EMAIL_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
} from 'atw-shared/utils'

import { Sex } from 'atw-shared/utils'
import { SaveUserFormValues, AppSnackBarType } from 'client/utils'
import { saveUserRequest } from 'client/http'
import { toggleSnackBar } from 'client/store/actions'
import { getHandleApiErrorMethod, handleError } from 'client/helpers'
import { MyDivider } from 'client/components'
import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
  checkEmail,
} from 'client/validation'
import dict from 'client/dictionary'

type Props = {
  initialValues?: SaveUserFormValues
  isNew?: boolean
  isMakingRequest?: boolean
  onAuthSuccess?: () => void
}

const countries = COUNTRIES.map(c => ({
  key: c.value,
  value: c.value,
  flag: c.value.toLowerCase(),
  text: c.label,
}))

countries.unshift({ key: '', value: '', flag: '', text: '' })

let maxDateOfBirth = new Date()

if (process.env.NODE_ENV === AppEnv.Test)
  maxDateOfBirth = new Date('2007-08-22T16:58:45.343Z')
maxDateOfBirth.setFullYear(maxDateOfBirth.getFullYear() - USER_MIN_AGE)

const initialValues = {
  email: '',
  username: '',
  password: '',
  dateOfBirth: '',
  country: '',
  sex: '',
}

let _setErrors

const SaveUserForm = (props: Props) => {
  //
  const dispatch = useDispatch()
  const { isNew, isMakingRequest, onAuthSuccess } = props
  const [apiErrors, setApiErrors] = useState(null)

  useEffect(() => {
    if (apiErrors) _setErrors(apiErrors)
  }, [apiErrors])

  const onSubmit = (values: SaveUserFormValues) => {
    if (isNew) {
      return saveUserRequest(values, true)
        .then(() => onAuthSuccess())
        .catch(getHandleApiErrorMethod(setApiErrors))
    } else {
      return saveUserRequest(values, false)
        .then(() =>
          dispatch(
            toggleSnackBar(
              AppSnackBarType.Success,
              dict.settingsPage.userDetails.messages.saved
            )
          )
        )
        .catch(getHandleApiErrorMethod(setApiErrors))
    }
  }

  return (
    <Formik
      initialValues={initialValues}
      initialErrors={isNew ? initialValues : {}}
      onSubmit={onSubmit}
      validateOnChange={false}
      validateOnBlur={false}
      enableReinitialize={!isNew}
    >
      {formik => {
        //
        const {
          values,
          errors,
          isSubmitting,
          handleSubmit,
          setErrors,
          setFieldError,
          setFieldValue,
          resetForm,
          isValid,
        } = formik

        _setErrors = setErrors

        const onEmailChange = (e, { value }) => {
          const err = checkPresence(value) || checkEmail(value)
          setFieldError('email', err || undefined)
          setFieldValue('email', value)
        }

        const onUsernameChange = (e, { value }) => {
          const err =
            checkPresence(value) ||
            checkAlphaChars()(value) ||
            checkMinLength(USERNAME_MIN_LENGTH)(value) ||
            checkMaxLength(USERNAME_MAX_LENGTH)(value)
          setFieldError('username', err || undefined)
          setFieldValue('username', value)
        }

        const onPasswordChange = (e, { value }) => {
          const err =
            checkPresence(value) ||
            checkAlphaChars(true)(value) ||
            checkMinLength(PASSWORD_MIN_LENGTH)(value) ||
            checkMaxLength(PASSWORD_MAX_LENGTH)(value)
          setFieldError('password', err || undefined)
          setFieldValue('password', value)
        }

        const onDateOfBirthChange = (e, { value }) => {
          if (value === null) return
          const err = checkPresence(value)
          setFieldError('dateOfBirth', err || undefined)
          if (value) {
            value.setHours(-value.getTimezoneOffset() / 60)
            setFieldValue('dateOfBirth', value.toISOString().substring(0, 10))
          }
        }

        const onCountryChange = (e, { value }) => {
          const err = checkPresence(String(value))
          setFieldError('country', err || undefined)
          e.target.name = 'country'
          setFieldValue('country', value)
        }

        const onSexChange = (e, { value }) => {
          const err = checkPresence(String(value))
          setFieldError('sex', err || undefined)
          e.target.name = 'sex'
          setFieldValue('sex', value)
        }

        const onClearBtnClick = () => {
          if (!isSubmitting && !isMakingRequest) {
            resetForm()
            setApiErrors(null)
          }
        }

        return (
          <>
            <Loader indeterminate active={isSubmitting}>
              {isNew ? dict.authPage.register.loader : dict.settingsPage.loader}
            </Loader>
            <Form
              onSubmit={e => {
                if (!isSubmitting && !isMakingRequest) {
                  if (!isValid) {
                    if (apiErrors) {
                      setErrors(apiErrors)
                    } else {
                      onEmailChange(e, { value: values.email })
                      onUsernameChange(e, { value: values.username })
                      onPasswordChange(e, { value: values.password })
                      onDateOfBirthChange(e, { value: values.dateOfBirth })
                      onCountryChange(e, { value: values.country })
                      onSexChange(e, { value: values.sex })
                    }
                  } else {
                    handleSubmit(e)
                  }
                }
              }}
            >
              {isNew && (
                <>
                  <Form.Input
                    name="email"
                    label={dict.authPage.register.fields.email.label}
                    placeholder={dict.authPage.register.fields.email.placeholder}
                    value={values.email}
                    onChange={onEmailChange}
                    disabled={isSubmitting}
                    autoComplete="off"
                    error={handleError(errors, 'email')}
                    maxLength={EMAIL_MAX_LENGTH}
                  />
                  <MyDivider />
                </>
              )}
              <Form.Input
                name="username"
                label={dict.authPage.register.fields.username}
                placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
                value={values.username}
                onChange={onUsernameChange}
                disabled={isSubmitting}
                autoComplete="off"
                error={handleError(errors, 'username')}
                maxLength={USERNAME_MAX_LENGTH}
              />
              <MyDivider />
              {isNew && (
                <>
                  <Form.Input
                    name="password"
                    type="password"
                    label={dict.authPage.register.fields.password}
                    placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
                    value={values.password}
                    onChange={onPasswordChange}
                    disabled={isSubmitting}
                    autoComplete="off"
                    error={handleError(errors, 'password')}
                    maxLength={PASSWORD_MAX_LENGTH}
                  />
                  <MyDivider />
                </>
              )}
              <Form.Field
                name="dateOfBirth"
                control={SemanticDatepicker}
                label={dict.authPage.register.fields.dateOfBirth.label}
                placeholder={dict.authPage.register.fields.dateOfBirth.placeholder}
                value={values.dateOfBirth ? new Date(values.dateOfBirth) : ''}
                maxDate={maxDateOfBirth}
                onChange={onDateOfBirthChange}
                disabled={isSubmitting}
                clearable={false}
                showToday={false}
                datePickerOnly
                format={dict.authPage.register.fields.dateOfBirth.format}
                icon={false}
                error={handleError(errors, 'dateOfBirth')}
              />
              <MyDivider />
              <Form.Dropdown
                name="country"
                label={dict.authPage.register.fields.country.label}
                placeholder={dict.authPage.register.fields.country.placeholder}
                value={values.country}
                options={countries}
                onChange={onCountryChange}
                disabled={isSubmitting}
                search
                selection
                error={handleError(errors, 'country')}
              />
              <MyDivider />
              <Form.Field
                label={dict.authPage.register.fields.sex}
                error={handleError(errors, 'sex')}
                style={{ margin: 0 }}
                disabled={isSubmitting}
              />
              <Grid>
                <Grid.Row columns={2}>
                  <Grid.Column width="5">
                    <Form.Checkbox
                      name="sex"
                      label={dict.common.sex.female}
                      value={Sex.Female}
                      checked={values.sex === Sex.Female}
                      onChange={onSexChange}
                      radio
                      disabled={isSubmitting}
                    />
                  </Grid.Column>
                  <Grid.Column width="5">
                    <Form.Checkbox
                      name="sex"
                      label={dict.common.sex.male}
                      value={Sex.Male}
                      checked={values.sex === Sex.Male}
                      onChange={onSexChange}
                      radio
                      disabled={isSubmitting}
                    />
                  </Grid.Column>
                </Grid.Row>
              </Grid>
              <Divider section />
              <Button.Group floated="right">
                <Button
                  basic
                  color="blue"
                  content={
                    isNew ? dict.authPage.register.clear : dict.settingsPage.buttons.reset
                  }
                  onClick={e => {
                    e.preventDefault()
                    onClearBtnClick()
                  }}
                />
                <Button type="submit" color="blue" loading={isSubmitting}>
                  {isNew ? dict.authPage.register.submit : dict.settingsPage.buttons.save}
                </Button>
              </Button.Group>
            </Form>
          </>
        )
      }}
    </Formik>
  )
}

export default SaveUserForm
