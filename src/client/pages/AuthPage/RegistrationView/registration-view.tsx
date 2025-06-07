import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatDate } from 'date-fns'
import get from 'lodash/get'

import { RegistrationForm, useMakeRequest } from '@karmello/wa-bb'
import { useSnackBar } from '@karmello/ui-bb'

import { ApiUrlPath, IUser, X_AUTH_TOKEN } from 'cat-shared/utils'
import { FormName, GENDERS } from 'client/utils'
import { usePageStateContext, usePage, useAuthHelpers } from 'client/hooks'
import { useGetCountries } from 'client/api'

export const RegistrationView = () => {
  const { t } = useTranslation('cat')

  const [apiErrors, setApiErrors] = useState<Record<string, string>>(null)

  const { navigateTo } = usePage()
  const { setRedirectQuestionId, redirectQuestionId, setAuthForm } = usePageStateContext()
  const { handleAuthSuccess } = useAuthHelpers()
  const { displayError } = useSnackBar()

  const { makeRequest, isRequestPending } = useMakeRequest()

  const {
    data: countries,
    isError: isGetCountriesError,
    error: getCountriesError,
  } = useGetCountries()

  useEffect(() => {
    displayError(get(getCountriesError, 'error'))
  }, [isGetCountriesError])

  return (
    <RegistrationForm
      handleSubmit={async formContext => {
        const formValues = formContext.getValues()
        return makeRequest({
          url: `/api${ApiUrlPath.RegisterUser}`,
          method: 'POST',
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
        const body: { user: IUser } = await res.json()
        handleAuthSuccess(body.user, res.headers.get(X_AUTH_TOKEN))
        if (redirectQuestionId) {
          setRedirectQuestionId(null)
          navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
        } else {
          navigateTo({ path: '/profile', query: { _id: body.user._id.toString() } })
        }
      }}
      onError={async res => {
        const err = await res.json()
        if ('errors' in err) {
          setApiErrors(err.errors)
        }
      }}
      countries={countries?.en}
      genders={GENDERS}
      loading={isRequestPending}
      externalErrors={apiErrors}
      registrationMessage={t('authPage.register.info.description')}
      emailInfo={t('authPage.register.email.info')}
      passwordInfo={t('authPage.register.password.info')}
      handleLoginBtnClick={() => {
        setAuthForm(FormName.AuthenticationForm)
        window.scrollTo(0, 0)
      }}
    />
  )
}
