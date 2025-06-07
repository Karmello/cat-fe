import { useEffect, useState } from 'react'
import get from 'lodash/get'

import { useSnackBar } from '@karmello/ui-bb'
import { RecoveryForm, useRecoverySocket, useMakeRequest } from '@karmello/wa-bb'

import { ApiUrlPath, SocketEvent, X_AUTH_TOKEN } from 'cat-shared/utils'
import { FormName } from 'client/utils'
import { usePageStateContext } from 'client/hooks'

export const RecoveryView = () => {
  const [apiErrors, setApiErrors] = useState<Record<string, string>>(null)
  const [recoveryToken, setRecoveryToken] = useState<string>('')

  const { setAuthForm } = usePageStateContext()
  const { displaySuccess, displayInfo, displayError } = useSnackBar()

  const {
    makeRequest: getRecoveryLink,
    isRequestPending: isGettingRecoveryLink,
    isOk: isGetRecoveryLinkOk,
  } = useMakeRequest()

  const { makeRequest: recoverPassword, isRequestPending: isRecoveringPassword } =
    useMakeRequest()

  const { startSocket, killSocket } = useRecoverySocket({
    socketPath: '/api/socket.io/email',
    emailConfirmedEventName: SocketEvent.EnablePasswordRecoveryField,
    handleEmailConfirmedEvent: data => {
      setRecoveryToken(data[X_AUTH_TOKEN])
      killSocket()
    },
  })

  useEffect(() => {
    return () => {
      killSocket()
    }
  }, [])

  return (
    <RecoveryForm
      handleSubmit={async formContext => {
        const { email, newPassword } = formContext.getValues()
        if (!recoveryToken) {
          return getRecoveryLink({
            url: `/api${ApiUrlPath.GetRecoveryLink}`,
            method: 'POST',
            body: { email },
          })
        } else {
          return recoverPassword({
            url: `/api${ApiUrlPath.RecoverPassword}`,
            method: 'PUT',
            headers: { [X_AUTH_TOKEN]: recoveryToken },
            body: { newPassword },
          })
        }
      }}
      onSuccess={async (res, formContext) => {
        const body = await res.json()
        if (!recoveryToken) {
          displayInfo(body.info)
          startSocket(formContext.getValues().email)
        } else {
          displaySuccess(body.success)
          setAuthForm(FormName.AuthenticationForm)
        }
      }}
      onError={async res => {
        const err = await res.json()
        if (!recoveryToken) {
          if (err.errors) {
            setApiErrors(err.errors)
          }
        } else {
          if ('errors' in err) {
            setApiErrors(err.errors)
          } else if ('error' in err) {
            displayError(err.error)
          }
        }
      }}
      loading={isGettingRecoveryLink || isRecoveringPassword}
      externalErrors={apiErrors}
      isEmailSent={isGetRecoveryLinkOk}
      activeField={!recoveryToken ? 'email' : 'newPassword'}
      handleGoBackBtnClick={() => {
        setAuthForm(FormName.AuthenticationForm)
        window.scrollTo(0, 0)
      }}
    />
  )
}
