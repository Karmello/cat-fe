/* eslint-disable @typescript-eslint/no-extra-semi */
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Form, Button, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'

import { AppMsgCode } from 'atw-shared/utils'
import { displaySnackBar, parseApiErrors } from 'client/services'
import { useUpdateUser } from 'client/api'
import { useAppContext } from 'client/hooks'
import { UpdateUserDetailsFormValues } from 'client/utils'

import EmailInput from './fields/email-input'
import UsernameInput from './fields/username-input'
import DateOfBirthPicker from './fields/date-of-birth-picker'
import CountryAutocomplete from './fields/country-autocomplete'
import SexCheckbox from './fields/sex-checkbox'

import globalStyles from 'src/client/styles/globals.module.scss'

const UpdateUserDetailsForm = () => {
  const { t } = useTranslation()
  const { authUser, setAuthUser } = useAppContext()

  const { email, username, dateOfBirth, country, sex } = authUser

  const [apiErrors, setApiErrors] = useState(null)

  const form = useForm<UpdateUserDetailsFormValues>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues: {
      email,
      username,
      dateOfBirth,
      country,
      sex,
    },
  })

  const {
    handleSubmit,
    formState: { isDirty },
    reset,
  } = form

  const { mutateAsync: updateUser, isLoading: isUpdatingUser } = useUpdateUser({
    onSuccess: data => {
      setAuthUser(data.user)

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

  const onSubmit = handleSubmit(async (data: UpdateUserDetailsFormValues) => {
    return updateUser({
      ...data,
      dateOfBirth: new Date(data.dateOfBirth).toISOString().split('T')[0],
    }).catch(() => null)
  })

  return (
    <FormProvider {...form}>
      <Form onSubmit={onSubmit}>
        <EmailInput isLoading={isUpdatingUser} apiErrors={apiErrors} />
        <Divider hidden />
        <UsernameInput isLoading={isUpdatingUser} apiErrors={apiErrors} />
        <Divider hidden />
        <DateOfBirthPicker isLoading={isUpdatingUser} />
        <Divider hidden />
        <CountryAutocomplete isLoading={isUpdatingUser} />
        <Divider hidden />
        <SexCheckbox isLoading={isUpdatingUser} />
        <Divider section />
        <div className={globalStyles.centered}>
          <Button
            className={globalStyles.secondaryBtn}
            content={t('common.buttons.reset')}
            onClick={onResetClick}
            disabled={isUpdatingUser || !isDirty}
          />
          <Button
            className={globalStyles.primaryBtn}
            type="submit"
            loading={isUpdatingUser}
            disabled={!isDirty}
          >
            {t('common.buttons.save')}
          </Button>
        </div>
      </Form>
    </FormProvider>
  )
}

export default UpdateUserDetailsForm
