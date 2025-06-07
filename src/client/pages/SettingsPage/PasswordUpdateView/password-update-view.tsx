import { useState } from 'react'

import { PasswordUpdateForm, useMakeRequest } from '@karmello/wa-bb'
import { useSnackBar } from '@karmello/ui-bb'

import { ApiUrlPath, X_AUTH_TOKEN } from 'cat-shared/utils'
import { getLocalAuthUser } from 'client/services'

export const PasswordUpdateView = () => {
  const [apiErrors, setApiErrors] = useState(null)

  const { displaySuccess, displayError } = useSnackBar()
  const { makeRequest, isRequestPending } = useMakeRequest()

  const { token } = getLocalAuthUser()

  return (
    <PasswordUpdateForm
      handleSubmit={formContext =>
        makeRequest({
          url: `/api${ApiUrlPath.UpdatePassword}`,
          method: 'PUT',
          headers: { [X_AUTH_TOKEN]: token },
          body: formContext.getValues(),
        })
      }
      onSuccess={async res => {
        const body = await res.json()
        displaySuccess(body.success)
      }}
      onError={async res => {
        const err = await res.json()
        if (err.errors) {
          setApiErrors(err.errors)
        } else if (err.error) {
          displayError(err.error)
        }
      }}
      loading={isRequestPending}
      externalErrors={apiErrors}
      style={{ maxWidth: '350px', margin: '0 auto' }}
    />
  )
}
