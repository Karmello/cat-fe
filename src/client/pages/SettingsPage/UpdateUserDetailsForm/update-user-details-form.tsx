import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatDate } from 'date-fns'

import {
  Form,
  FormFields,
  FormField,
  Button,
  FlexContainer,
  useSnackBar,
} from '@karmello/ui-bb'

import {
  EMAIL_MAX_LENGTH,
  Sex,
  USERNAME_MAX_LENGTH,
  USERNAME_MIN_LENGTH,
} from 'cat-shared/utils'

import { useGetCountries, useUpdateUser } from 'client/api'
import { useAppContext } from 'client/hooks'

export const UpdateUserDetailsForm = () => {
  const { t, i18n } = useTranslation('cat')
  const { authUser, setAuthUser } = useAppContext()
  const { displaySuccess, displayError } = useSnackBar()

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
      displaySuccess(data.success)
    },
    onError: err => {
      if ('errors' in err) {
        setApiErrors(err.errors)
      } else if ('error' in err) {
        displayError(err.error)
      }
    },
  })

  const handleSubmit = form => {
    const values = form.getValues()
    updateUser({
      ...values,
      dateOfBirth: formatDate(
        `${values.dateOfBirth.year}-${values.dateOfBirth.month}-${values.dateOfBirth.day}`,
        'yyyy-MM-dd'
      ),
      sex: values.sex[0],
    })
      .then(data => {
        const { email, username, dateOfBirth, country, sex } = data.user
        const dobDate = new Date(dateOfBirth)
        form.reset({
          email,
          username,
          dateOfBirth: {
            year: dobDate.getFullYear().toString(),
            month: dobDate.getMonth().toString(),
            day: dobDate.getDate().toString(),
          },
          country,
          sex: [sex],
        })
      })
      .catch(() => null)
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
          sex: [sex],
        },
      }}
      handleSubmit={handleSubmit}
      loading={isUpdatingUser}
      externalErrors={apiErrors}
      style={{ maxWidth: '450px', margin: '0 auto' }}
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
