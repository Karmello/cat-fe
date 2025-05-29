import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import {
  AppMsgCode,
  EMAIL_MAX_LENGTH,
  Sex,
  USERNAME_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
} from 'cat-shared/utils'

import {
  Form,
  FormFields,
  FormField,
  Button,
  Divider,
  FlexContainer,
} from '@karmello/ui-bb'
import { UpdateUserDetailsFormValues } from 'client/utils'
import { displaySnackBar, parseApiErrors } from 'client/services'
import { useGetCountries, useUpdateUser } from 'client/api'
import { useAppContext } from 'client/hooks'

const UpdateUserDetailsForm = () => {
  const { t, i18n } = useTranslation('cat')
  const { authUser, setAuthUser } = useAppContext()

  const { email, username, dateOfBirth, country, sex } = authUser

  const [apiErrors, setApiErrors] = useState(null)

  const { data: countries, isLoading: isLoadingCountries } = useGetCountries({
    onError: err => {
      // if (err?.msg) {
      //   setError('country', {
      //     message: t(`apiMsgs.${err.msg.code}`),
      //   })
      //   displaySnackBar(err.msg)
      // }
    },
  })

  const { mutateAsync: updateUser, isLoading: isUpdatingUser } = useUpdateUser({
    onSuccess: data => {
      setAuthUser(data.user)

      if (data?.msg?.code === AppMsgCode.UserDetailsUpdated) {
        displaySnackBar(data.msg)
      }

      const { email, username, dateOfBirth, country, sex } = data.user
      // reset({ email, username, dateOfBirth, country, sex })
    },
    onError: err => {
      if (err?.valErr) {
        setApiErrors(parseApiErrors(err.valErr, t))
      }
    },
  })

  const handleSubmit = form => {
    const data = form.getValues()
    updateUser({
      ...data,
      dateOfBirth: new Date(data.dateOfBirth).toISOString().split('T')[0],
    }).catch(() => null)
  }

  const dobDate = new Date(dateOfBirth)

  return (
    <Form
      config={{
        defaultValues: {
          email,
          username,
          dateOfBirth: {
            year: dobDate.getFullYear().toString(),
            month: dobDate.getMonth().toString(),
            day: dobDate.getDate().toString(),
          },
          country,
          sex,
        },
      }}
      handleSubmit={handleSubmit}
      loading={isUpdatingUser}
      style={{ maxWidth: '500px', margin: '0 auto' }}
    >
      {({
        formContext: {
          reset,
          formState: { isDirty },
        },
        loading,
      }) => {
        const onResetClick = e => {
          e.preventDefault()
          reset()
          setApiErrors(null)
        }

        return (
          <>
            <FormFields>
              <FormField
                name="email"
                label={t('common.email.label')}
                info={t('authPage.register.email.info')}
                inputProps={{
                  width: '100%',
                  placeholder: t('common.email.placeholder'),
                }}
                validation={{
                  required: true,
                  type: 'email',
                  maxLength: EMAIL_MAX_LENGTH,
                }}
              />
              <FormField
                name="username"
                label={t('common.username.label')}
                inputProps={{
                  width: '100%',
                  placeholder: `${USERNAME_MIN_LENGTH} - ${USERNAME_MAX_LENGTH}`,
                }}
                validation={{
                  required: true,
                  type: 'username',
                  minLength: USERNAME_MIN_LENGTH,
                  maxLength: USERNAME_MAX_LENGTH,
                }}
              />
              <FormField
                name="dateOfBirth"
                label={t('common.dateOfBirth.label')}
                datePickerProps={{ width: '100%' }}
                validation={{ required: true }}
              />
              <FormField
                name="country"
                label={t('common.country.label')}
                autoCompleteProps={{
                  options: countries ? countries[i18n.language.toLowerCase()] : [],
                  width: '100%',
                  placeholder: t('common.country.placeholder'),
                }}
                validation={{ required: true }}
                disabled={loading || isLoadingCountries}
              />
              <FormField
                name="sex"
                label={t('common.sex.label')}
                checkBoxGroupProps={{
                  options: [
                    { value: Sex.Female, text: t('common.sex.female') },
                    { value: Sex.Male, text: t('common.sex.male') },
                  ],
                }}
                validation={{ required: true }}
                disabled={loading}
              />
            </FormFields>
            <FlexContainer verticalOnMobile>
              <Button
                color="info"
                loading={isUpdatingUser}
                disabled={!isDirty}
                type="submit"
              >
                {t('common.buttons.save')}
              </Button>
              <Button simple disabled={isUpdatingUser || !isDirty} onClick={onResetClick}>
                {t('common.buttons.reset')}
              </Button>
            </FlexContainer>
          </>
        )
      }}
    </Form>
  )
}

export default UpdateUserDetailsForm
