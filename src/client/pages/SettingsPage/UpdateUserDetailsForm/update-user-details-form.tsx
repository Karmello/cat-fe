/* eslint-disable @typescript-eslint/no-extra-semi */
import { useEffect, useState, useCallback } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { Form, Button, Divider, Grid } from 'semantic-ui-react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'
import { useTranslation } from 'react-i18next'
import moment from 'moment'

import {
  USERNAME_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
  USER_MIN_DATE_OF_BIRTH,
  Sex,
  AppMsgCode,
  EMAIL_MAX_LENGTH,
  DATE_FORMAT,
} from 'atw-shared/utils'

import { hasCredentialAllCharsValid, isEmailValid } from 'atw-shared/validation'

import {
  DATE_PICKER_LOCALES,
  DEFAULT_THEME,
  State,
  UpdateUserDetailsFormValues,
} from 'client/utils'

import {
  displaySnackBar,
  getAccountStatus,
  parseApiErrors,
  getLocalLastUserConfig,
} from 'client/services'

import { useGetCountries, useUpdateUser } from 'client/api'
import { setUser, setAccountStatus } from 'client/store/actions'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './update-user-details-form.module.scss'

const UpdateUserDetailsForm = () => {
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()

  const { email, username, dateOfBirth, country, sex } = useSelector(
    (state: State) => state.api.user
  )

  const [apiErrors, setApiErrors] = useState(null)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
    setError,
  } = useForm<UpdateUserDetailsFormValues>({
    mode: 'onChange',
    defaultValues: {
      email,
      username,
      dateOfBirth,
      country,
      sex,
    },
  })

  const { data: countries, isLoading: isLoadingCountries } = useGetCountries({
    onError: err => {
      if (err?.msg) {
        setApiErrors({
          ...apiErrors,
          country: t(`apiMsgs.${err.msg.code}`),
        })
      }
    },
  })

  const { mutateAsync: updateUser, isLoading: isUpdatingUser } = useUpdateUser({
    onSuccess: data => {
      dispatch(setUser(data.user))
      dispatch(setAccountStatus(getAccountStatus(data.user)))

      if (data?.msg?.code === AppMsgCode.UserDetailsUpdated) {
        displaySnackBar(data.msg)
      }

      const { email, username, dateOfBirth, country, sex } = data.user
      reset({ email, username, dateOfBirth, country, sex })
    },
    onError: err => {
      if (err?.valErr) {
        setApiErrors(parseApiErrors(err.valErr))
      }
    },
  })

  const onResetClick = e => {
    e.preventDefault()
    reset()
    setApiErrors(null)
  }

  useEffect(() => {
    if (apiErrors) {
      Object.keys(apiErrors).forEach((key: keyof UpdateUserDetailsFormValues) => {
        setError(key, {
          message: apiErrors[key],
        })
      })
    }
  }, [apiErrors, setError])

  const emailInput = useCallback(() => {
    return (
      <input
        {...register('email', {
          required: t('common.validation.required'),
          validate: value => isEmailValid(value) || t('common.validation.invalid'),
        })}
        placeholder={t('common.email.placeholder')}
        maxLength={EMAIL_MAX_LENGTH}
        autoComplete="off"
      />
    )
  }, [register, t])

  const usernameInput = useCallback(() => {
    return (
      <input
        {...register('username', {
          required: t('common.validation.required'),
          minLength: {
            value: USERNAME_MIN_LENGTH,
            message: t('common.validation.minLength', { min: USERNAME_MIN_LENGTH }),
          },
          maxLength: {
            value: USERNAME_MAX_LENGTH,
            message: t('common.validation.maxLength', { max: USERNAME_MAX_LENGTH }),
          },
          validate: value =>
            hasCredentialAllCharsValid(value) || t('common.validation.invalidChars'),
        })}
        placeholder={`${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`}
        maxLength={USERNAME_MAX_LENGTH}
        autoComplete="off"
      />
    )
  }, [register, t])

  return (
    <div className={styles.container}>
      <Form
        onSubmit={handleSubmit(async (data: UpdateUserDetailsFormValues) => {
          console.log(data, {
            ...data,
            dateOfBirth: moment(data.dateOfBirth).format(DATE_FORMAT),
          })
          return updateUser({
            ...data,
            dateOfBirth: moment(data.dateOfBirth).format(DATE_FORMAT),
          }).catch(() => null)
        })}
      >
        <Form.Input
          control={emailInput}
          label={t('common.email.label')}
          disabled={isUpdatingUser}
          error={
            errors.email ? { content: errors.email.message, pointing: 'below' } : null
          }
        />
        <Divider hidden />
        <Form.Input
          control={usernameInput}
          label={t('settingsPage.userDetails.fields.username')}
          disabled={isUpdatingUser}
          error={
            errors.username
              ? { content: errors.username.message, pointing: 'below' }
              : null
          }
        />
        <Divider hidden />
        <Controller
          control={control}
          name="dateOfBirth"
          rules={{
            required: t('common.validation.required'),
          }}
          render={({ field: { name, value, ref, onChange } }) => {
            return (
              <Form.Field
                control={() => (
                  <SemanticDatepicker
                    name={name}
                    ref={ref}
                    onChange={(e, data) => {
                      if (e) {
                        const date = data.value as Date
                        if (date) {
                          date.setHours(-new Date(date).getTimezoneOffset() / 60)
                          console.log(date.toString())
                          ;(e.target as HTMLInputElement).value = date.toString()
                        } else {
                          ;(e.target as HTMLInputElement).value = null
                        }
                        onChange(e)
                      }
                    }}
                    value={value ? new Date(value) : null}
                    format={t('settingsPage.userDetails.fields.dateOfBirth.format')}
                    placeholder={t(
                      'settingsPage.userDetails.fields.dateOfBirth.placeholder'
                    )}
                    minDate={new Date(USER_MIN_DATE_OF_BIRTH)}
                    maxDate={new Date()}
                    autoComplete="off"
                    locale={DATE_PICKER_LOCALES[i18n.language]}
                    showToday={false}
                    inverted={
                      (getLocalLastUserConfig().theme || DEFAULT_THEME) === 'dark'
                    }
                    clearIcon={null}
                  />
                )}
                label={t('settingsPage.userDetails.fields.dateOfBirth.label')}
                disabled={isUpdatingUser}
                error={
                  errors.dateOfBirth
                    ? { content: errors.dateOfBirth.message, pointing: 'below' }
                    : null
                }
              />
            )
          }}
        />
        <Divider hidden />
        <Controller
          control={control}
          name="country"
          rules={{
            required: t('common.validation.required'),
          }}
          render={({ field: { value, onChange } }) => {
            return (
              <Form.Dropdown
                label={t('settingsPage.userDetails.fields.country.label')}
                placeholder={t('settingsPage.userDetails.fields.country.placeholder')}
                value={value}
                options={countries ? countries[i18n.language.toLowerCase()] : []}
                onChange={(e, data) => {
                  if (e) {
                    ;(e.target as HTMLInputElement).value = String(data.value)
                    onChange(e)
                  }
                }}
                search
                selection
                loading={isLoadingCountries}
                disabled={isUpdatingUser}
                error={
                  errors.country
                    ? { content: errors.country.message, pointing: 'below' }
                    : null
                }
              />
            )
          }}
        />
        <Divider hidden />
        <Controller
          control={control}
          name="sex"
          rules={{
            required: t('common.validation.required'),
          }}
          render={({ field: { value, onChange } }) => {
            return (
              <>
                <Form.Field
                  label={t('settingsPage.userDetails.fields.sex')}
                  style={{ margin: 0 }}
                  disabled={isUpdatingUser}
                  error={
                    errors.sex ? { content: errors.sex.message, pointing: 'below' } : null
                  }
                />
                <Grid>
                  <Grid.Row columns={2}>
                    <Grid.Column width="5">
                      <Form.Checkbox
                        name="sex"
                        label={t('common.sex.female')}
                        value={Sex.Female}
                        checked={value === Sex.Female}
                        onChange={(e, data) => {
                          if (e) {
                            ;(e.target as HTMLInputElement).value = data.value as Sex
                            onChange(e)
                          }
                        }}
                        radio
                        disabled={isUpdatingUser}
                      />
                    </Grid.Column>
                    <Grid.Column width="5">
                      <Form.Checkbox
                        name="sex"
                        label={t('common.sex.male')}
                        value={Sex.Male}
                        checked={value === Sex.Male}
                        onChange={(e, data) => {
                          if (e) {
                            ;(e.target as HTMLInputElement).value = data.value as Sex
                            onChange(e)
                          }
                        }}
                        radio
                        disabled={isUpdatingUser}
                      />
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </>
            )
          }}
        />
        <Divider section />
        <div className={globalStyles.centered}>
          <Button
            className={globalStyles.primaryBtn}
            type="submit"
            loading={isUpdatingUser}
            disabled={!isDirty}
          >
            {t('common.buttons.save')}
          </Button>
          <Button
            className={globalStyles.secondaryBtn}
            content={t('common.buttons.reset')}
            onClick={onResetClick}
            disabled={isUpdatingUser || !isDirty}
          />
        </div>
      </Form>
    </div>
  )
}

export default UpdateUserDetailsForm
