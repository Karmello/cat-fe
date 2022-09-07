import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Formik } from 'formik'
import { Form, Button, Loader, Grid, Divider } from 'semantic-ui-react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'

import {
  USER_MIN_AGE,
  AppEnv,
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  Sex,
  AppMsgCode,
} from 'atw-shared/utils'

import {
  checkPresence,
  checkMinLength,
  checkMaxLength,
  checkAlphaChars,
} from 'client/validation'

import { UpdateUserDetailsFormValues } from 'client/utils'
import { setUser, setAccountStatus } from 'client/store/actions'
import { handleError } from 'client/helpers'
import { useStoreData, useApiDataMapper, useSnackBar } from 'client/hooks'
import { useGetCountries, useUpdateUser } from 'client/api'

let maxDateOfBirth = new Date()
if (process.env.NODE_ENV === AppEnv.Test) {
  maxDateOfBirth = new Date('2007-08-22T16:58:45.343Z')
}
maxDateOfBirth.setFullYear(maxDateOfBirth.getFullYear() - USER_MIN_AGE)

const UpdateUserDetailsForm = () => {
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()
  const { getAccountStatus, parseApiErrors } = useApiDataMapper()

  const { data: countries, isLoading: isLoadingCountries } = useGetCountries({
    onError: err => {
      if (err?.msg) {
        setApiErrors({
          ...apiErrors,
          country: err.msg.text,
        })
      }
    },
  })

  const { mutateAsync: updateUser } = useUpdateUser({
    onSuccess: data => {
      dispatch(setUser(data.user))
      dispatch(setAccountStatus(getAccountStatus(data.user)))

      if (data?.msg?.code === AppMsgCode.SuccessfullyUpdated) {
        displaySnackBar(data.msg)
      }
    },
    onError: err => {
      if (err?.valErr) {
        setApiErrors(parseApiErrors(err.valErr))
      }
    },
  })

  const {
    api: { user },
  } = useStoreData()

  const dispatch = useDispatch()
  const [apiErrors, setApiErrors] = useState(null)

  const handleUserDetailsUpdate = (values: UpdateUserDetailsFormValues) => {
    return updateUser(values)
  }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', position: 'relative' }}>
      <Formik
        initialValues={user}
        onSubmit={handleUserDetailsUpdate}
        validateOnChange={false}
        validateOnBlur={false}
        enableReinitialize={true}
        isInitialValid={true}
      >
        {formik => {
          const {
            values,
            errors,
            isSubmitting,
            handleSubmit,
            setFieldError,
            setFieldValue,
            setErrors,
            resetForm,
            isValid,
            dirty,
          } = formik

          useEffect(() => {
            if (apiErrors) setErrors(apiErrors)
          }, [apiErrors, setErrors])

          const onUsernameChange = (e, { value }) => {
            const err =
              checkPresence(value) ||
              checkAlphaChars()(value) ||
              checkMinLength(USERNAME_MIN_LENGTH)(value) ||
              checkMaxLength(USERNAME_MAX_LENGTH)(value)
            setFieldError('username', err || undefined)
            setFieldValue('username', value)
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

          const onSubmit = e => {
            if (!isSubmitting) {
              if (!isValid) {
                if (apiErrors) {
                  setApiErrors(apiErrors)
                } else {
                  onUsernameChange(e, { value: values.username })
                  onDateOfBirthChange(e, { value: new Date(values.dateOfBirth) })
                  onCountryChange(e, { value: values.country })
                  onSexChange(e, { value: values.sex })
                }
              } else {
                handleSubmit(e)
              }
            }
          }

          const onResetBtnClick = e => {
            e.preventDefault()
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
              <Form onSubmit={onSubmit}>
                <Form.Input
                  name="username"
                  label={t('settingsPage.userDetails.fields.username')}
                  placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
                  value={values.username}
                  onChange={onUsernameChange}
                  disabled={isSubmitting}
                  autoComplete="off"
                  error={handleError(errors, 'username')}
                  maxLength={USERNAME_MAX_LENGTH}
                />
                <Divider hidden />
                <Form.Field
                  name="dateOfBirth"
                  control={SemanticDatepicker}
                  label={t('settingsPage.userDetails.fields.dateOfBirth.label')}
                  placeholder={t(
                    'settingsPage.userDetails.fields.dateOfBirth.placeholder'
                  )}
                  value={values.dateOfBirth ? new Date(values.dateOfBirth) : ''}
                  maxDate={maxDateOfBirth}
                  onChange={onDateOfBirthChange}
                  disabled={isSubmitting}
                  clearable={false}
                  showToday={false}
                  datePickerOnly
                  format={t('settingsPage.userDetails.fields.dateOfBirth.format')}
                  icon={false}
                  error={handleError(errors, 'dateOfBirth')}
                />
                <Divider hidden />
                <Form.Dropdown
                  name="country"
                  label={t('settingsPage.userDetails.fields.country.label')}
                  placeholder={t('settingsPage.userDetails.fields.country.placeholder')}
                  value={values.country}
                  options={countries || []}
                  onChange={onCountryChange}
                  disabled={isSubmitting || isLoadingCountries}
                  loading={isLoadingCountries}
                  search
                  selection
                  clearable
                  error={handleError(errors, 'country')}
                />
                <Divider hidden />
                <Form.Field
                  label={t('settingsPage.userDetails.fields.sex')}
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
                <div style={{ textAlign: 'right' }}>
                  <Button.Group>
                    <Button
                      basic
                      color="blue"
                      content={t('settingsPage.buttons.reset')}
                      onClick={onResetBtnClick}
                    />
                    <Button
                      type="submit"
                      color="blue"
                      loading={isSubmitting}
                      disabled={isLoadingCountries || !dirty || !isValid}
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

export default UpdateUserDetailsForm
