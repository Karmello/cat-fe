import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import get from 'lodash/get'

import { UserUpdateForm, useMakeRequest } from '@karmello/wa-bb'
import { useSnackBar } from '@karmello/ui-bb'

import { ApiUrlPath, IUser, X_AUTH_TOKEN } from 'cat-shared/utils'
import { useGetCountries } from 'client/api'
import { useAppContext } from 'client/hooks'
import { getLocalAuthUser } from 'client/services'
import { GENDERS } from 'client/utils'
import { formatDate } from 'date-fns'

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

  const { makeRequest, isRequestPending } = useMakeRequest()

  return (
    <UserUpdateForm
      config={{ defaultValues: userToFormValues(authUser) }}
      handleSubmit={formContext => {
        const formValues = formContext.getValues()
        return makeRequest({
          url: `/api${ApiUrlPath.UpdateUser}`,
          method: 'PUT',
          headers: { [X_AUTH_TOKEN]: token },
          body: {
            ...formValues,
            dateOfBirth: formatDate(
              `${formValues.dateOfBirth.year}-${Number(formValues.dateOfBirth.month) + 1}-${formValues.dateOfBirth.day}`,
              'yyyy-MM-dd'
            ),
            sex: formValues.sex[0],
          },
        })
      }}
      onSuccess={async res => {
        const body = await res.json()
        const user = get(body, 'user') as IUser
        setAuthUser(user)
        displaySuccess(get(body, 'success'))
      }}
      onError={async res => {
        const err = await res.json()
        if ('errors' in err) {
          setApiErrors(err.errors)
        } else if ('error' in err) {
          displayError(err.error)
        }
      }}
      countries={countries?.en || []}
      genders={GENDERS}
      loading={isRequestPending}
      externalErrors={apiErrors}
      emailInfo={t('settingsPage.updateDetails.email.info')}
      style={{ maxWidth: '450px', margin: '0 auto' }}
    />
  )
}
