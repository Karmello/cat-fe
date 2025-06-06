import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import get from 'lodash/get'

import { UserUpdateForm, useUpdateUser } from '@karmello/wa-bb'
import { useSnackBar } from '@karmello/ui-bb'

import { ApiUrlPath, IUser, X_AUTH_TOKEN } from 'cat-shared/utils'
import { useGetCountries } from 'client/api'
import { useAppContext } from 'client/hooks'
import { getLocalAuthUser } from 'client/services'
import { GENDERS } from 'client/utils'

const userToFormValues = (user: IUser) => {
  const { email, username, dateOfBirth, country, sex } = user
  const dobDate = new Date(dateOfBirth)

  return {
    email,
    username,
    dateOfBirth: {
      year: dobDate.getFullYear().toString(),
      month: dobDate.getMonth().toString(),
      day: dobDate.getDate().toString(),
    },
    country,
    sex,
  }
}

export const UserUpdateView = () => {
  const { t } = useTranslation('cat')
  const { authUser, setAuthUser } = useAppContext()
  const { displaySuccess, displayError } = useSnackBar()

  const [apiErrors, setApiErrors] = useState(null)

  const { data: countries, isLoading: isLoadingCountries } = useGetCountries()
  const { token } = getLocalAuthUser()

  const { mutateAsync: updateUser, isPending: isUpdatingUser } = useUpdateUser(
    `/api${ApiUrlPath.UpdateUser}`,
    {
      name: X_AUTH_TOKEN,
      value: token,
    }
  )

  return (
    <UserUpdateForm
      config={{ defaultValues: userToFormValues(authUser) }}
      handleSubmit={formContext => {
        updateUser(formContext.getValues())
          .then(({ body }) => {
            const user = get(body, 'user') as IUser
            formContext.reset(userToFormValues(user))
            setAuthUser(user)
            displaySuccess(get(body, 'success'))
          })
          .catch(err => {
            if ('errors' in err) {
              setApiErrors(err.errors)
            } else if ('error' in err) {
              displayError(err.error)
            }
          })
      }}
      countries={countries?.en || []}
      genders={GENDERS}
      loading={isUpdatingUser}
      externalErrors={apiErrors}
      emailInfo={t('settingsPage.updateDetails.email.info')}
      style={{ maxWidth: '450px', margin: '0 auto' }}
    />
  )
}
