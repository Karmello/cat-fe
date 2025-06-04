import { useEffect, useState } from 'react'
import get from 'lodash/get'

import { useSnackBar } from '@karmello/ui-bb'

import {
  RecoveryForm,
  useGetRecoveryLink,
  useRecoverPassword,
  useRecoverySocket,
} from '@karmello/wa-bb'

import { ApiUrlPath, SocketEvent, X_AUTH_TOKEN } from 'cat-shared/utils'
import { FormName } from 'client/utils'
import { usePageStateContext } from 'client/hooks'

export const RecoveryView = () => {
  const [apiErrors, setApiErrors] = useState<Record<string, string>>(null)
  const [recoveryToken, setRecoveryToken] = useState<string>('')

  const { setAuthForm } = usePageStateContext()
  const { displaySuccess, displayInfo, displayError } = useSnackBar()

  const {
    mutateAsync: getRecoveryLink,
    isPending: isGettingRecoveryLink,
    isSuccess: getRecoveryLinkSuccess,
  } = useGetRecoveryLink(`/api${ApiUrlPath.GetRecoveryLink}`)

  const { mutateAsync: recoverPassword, isPending: isRecoveringPassword } =
    useRecoverPassword(`/api${ApiUrlPath.RecoverPassword}`, {
      name: X_AUTH_TOKEN,
      value: recoveryToken,
    })

  const { startSocket, killSocket } = useRecoverySocket({
    socketPath: '/api/socket.io/email',
    emailConfirmedEventName: SocketEvent.EnablePasswordRecoveryField,
    handleEmailConfirmedEvent: data => {
      setRecoveryToken(data[X_AUTH_TOKEN])
    },
  })

  useEffect(() => {
    return () => {
      killSocket()
    }
  }, [])

  return (
    <RecoveryForm
      handleSubmit={formContext => {
        const { email, newPassword } = formContext.getValues()
        if (!recoveryToken) {
          getRecoveryLink({ email })
            .then(data => {
              startSocket(email)
              displayInfo(get(data, 'body.info'))
            })
            .catch(err => {
              setApiErrors(err.errors)
            })
        } else {
          recoverPassword({ newPassword })
            .then(data => {
              killSocket()
              displaySuccess(get(data, 'body.success'))
              setAuthForm(FormName.AuthenticationForm)
            })
            .catch(err => {
              if ('errors' in err) {
                setApiErrors(err.errors)
              } else if ('error' in err) {
                displayError(err.error)
              }
            })
        }
      }}
      loading={isGettingRecoveryLink || isRecoveringPassword}
      externalErrors={apiErrors}
      isEmailSent={getRecoveryLinkSuccess}
      activeField={!recoveryToken ? 'email' : 'newPassword'}
      handleGoBackBtnClick={() => {
        setAuthForm(FormName.AuthenticationForm)
        window.scrollTo(0, 0)
      }}
    />
  )
}
