import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import get from 'lodash/get'

import { RegistrationForm, useRegisterUser } from '@karmello/wa-bb'
import { useSnackBar } from '@karmello/ui-bb'

import { ApiUrlPath, IUser } from 'cat-shared/utils'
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

  const { mutateAsync: registerUser, isPending: isRegistering } = useRegisterUser(
    `/api${ApiUrlPath.RegisterUser}`
  )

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
      handleSubmit={formContext => {
        registerUser(formContext.getValues())
          .then(({ body, token }) => {
            const { user } = body as { user: IUser }
            handleAuthSuccess(user, token)

            if (redirectQuestionId) {
              navigateTo({ path: '/question', query: { _id: redirectQuestionId } })
              setRedirectQuestionId(null)
            } else {
              navigateTo({ path: '/profile', query: { _id: user._id.toString() } })
            }
          })
          .catch(err => {
            if ('errors' in err) {
              setApiErrors(err.errors)
            }
          })
      }}
      countries={countries?.en}
      genders={GENDERS}
      loading={isRegistering}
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
