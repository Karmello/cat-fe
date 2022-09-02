import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Formik } from 'formik'
import { Form, Button, Loader, Grid, Divider } from 'semantic-ui-react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'

import {
  USER_MIN_AGE,
  AppEnv,
  EMAIL_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
  Sex,
} from 'atw-shared/utils'

import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
  checkEmail,
} from 'client/validation'

import { RegisterFormValues } from 'client/utils'
import { handleError } from 'client/helpers'
import { useGetCountries } from 'client/api'

let maxDateOfBirth = new Date()
if (process.env.NODE_ENV === AppEnv.Test) {
  maxDateOfBirth = new Date('2007-08-22T16:58:45.343Z')
}
maxDateOfBirth.setFullYear(maxDateOfBirth.getFullYear() - USER_MIN_AGE)

type Props = {
  handleRegistration: (values: RegisterFormValues) => Promise<unknown>
  regisApiErrors: RegisterFormValues
  setRegisApiErrors: (errors: RegisterFormValues) => void
}

const RegisterForm = ({
  handleRegistration,
  regisApiErrors,
  setRegisApiErrors,
}: Props) => {
  const { t } = useTranslation()

  const { data: countries, isLoading: isLoadingCountries } = useGetCountries({
    onError: err => {
      if (err?.msg) {
        setRegisApiErrors({
          ...regisApiErrors,
          country: err.msg.text,
        })
      }
    },
  })

  return (
    <Formik
      initialValues={{
        email: '',
        username: '',
        password: '',
        dateOfBirth: '',
        country: '',
        sex: '',
      }}
      initialErrors={{
        email: '',
        username: '',
        password: '',
        dateOfBirth: '',
        country: '',
        sex: '',
      }}
      onSubmit={handleRegistration}
      validateOnChange={false}
      validateOnBlur={false}
      enableReinitialize={false}
    >
      {formik => {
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

        useEffect(() => {
          if (regisApiErrors) setErrors(regisApiErrors)
        }, [regisApiErrors])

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
            const dateValue = new Date(value)
            dateValue.setHours(-new Date(dateValue).getTimezoneOffset() / 60)
            setFieldValue('dateOfBirth', dateValue.toISOString().substring(0, 10))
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
          if (!isSubmitting) {
            resetForm()
            setRegisApiErrors(null)
          }
        }

        const onSubmit = e => {
          if (!isSubmitting) {
            if (!isValid) {
              if (regisApiErrors) {
                setErrors(regisApiErrors)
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
        }

        return (
          <>
            <Loader indeterminate active={isSubmitting}>
              {t('authPage.register.loader')}
            </Loader>
            <Form onSubmit={onSubmit}>
              <Form.Input
                name="email"
                label={t('authPage.register.fields.email.label')}
                placeholder={t('authPage.register.fields.email.placeholder')}
                value={values.email}
                onChange={onEmailChange}
                disabled={isSubmitting}
                autoComplete="off"
                error={handleError(errors, 'email')}
                maxLength={EMAIL_MAX_LENGTH}
              />
              <Divider hidden />
              <Form.Input
                name="username"
                label={t('authPage.register.fields.username')}
                placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
                value={values.username}
                onChange={onUsernameChange}
                disabled={isSubmitting}
                autoComplete="off"
                error={handleError(errors, 'username')}
                maxLength={USERNAME_MAX_LENGTH}
              />
              <Divider hidden />
              <Form.Input
                name="password"
                type="password"
                label={t('authPage.register.fields.password')}
                placeholder={`${PASSWORD_MIN_LENGTH} - ${PASSWORD_MAX_LENGTH}`}
                value={values.password}
                onChange={onPasswordChange}
                disabled={isSubmitting}
                autoComplete="off"
                error={handleError(errors, 'password')}
                maxLength={PASSWORD_MAX_LENGTH}
              />
              <Divider hidden />
              <Form.Field
                name="dateOfBirth"
                control={SemanticDatepicker}
                label={t('authPage.register.fields.dateOfBirth.label')}
                placeholder={t('authPage.register.fields.dateOfBirth.placeholder')}
                value={values.dateOfBirth ? new Date(values.dateOfBirth) : ''}
                maxDate={maxDateOfBirth}
                onChange={onDateOfBirthChange}
                disabled={isSubmitting}
                clearable={false}
                showToday={false}
                datePickerOnly
                format={t('authPage.register.fields.dateOfBirth.format')}
                icon={false}
                error={handleError(errors, 'dateOfBirth')}
              />
              <Divider hidden />
              <Form.Dropdown
                name="country"
                label={t('authPage.register.fields.country.label')}
                placeholder={t('authPage.register.fields.country.placeholder')}
                value={values.country}
                options={countries || []}
                onChange={onCountryChange}
                disabled={isSubmitting || isLoadingCountries}
                search
                selection
                clearable
                error={handleError(errors, 'country')}
                loading={isLoadingCountries}
              />
              <Divider hidden />
              <Form.Field
                label={t('authPage.register.fields.sex')}
                error={handleError(errors, 'sex')}
                style={{ margin: 0 }}
                disabled={isSubmitting}
              />
              <Grid>
                <Grid.Row columns={2}>
                  <Grid.Column width="5">
                    <Form.Checkbox
                      name="sex"
                      label={t('common.sex.female')}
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
                      label={t('common.sex.male')}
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
                  content={t('authPage.register.clear')}
                  onClick={e => {
                    e.preventDefault()
                    onClearBtnClick()
                  }}
                />
                <Button
                  type="submit"
                  color="blue"
                  loading={isSubmitting}
                  disabled={isLoadingCountries}
                >
                  {t('authPage.register.submit')}
                </Button>
              </Button.Group>
            </Form>
          </>
        )
      }}
    </Formik>
  )
}

export default RegisterForm
