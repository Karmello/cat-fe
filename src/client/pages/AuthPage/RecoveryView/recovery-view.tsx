import { useSnackBar } from '@karmello/ui-bb'
import { RecoveryForm } from '@karmello/wa-bb'

import { ApiUrlPath, SocketEvent, X_AUTH_TOKEN } from 'cat-shared/utils'
import { FormName } from 'client/utils'
import { usePageStateContext } from 'client/hooks'

export const RecoveryView = () => {
  const { setAuthForm } = usePageStateContext()
  const { displaySuccess, displayInfo } = useSnackBar()

  return null

  // return (
  //   <RecoveryForm
  //     getRecoveryLinkUrl={`/api${ApiUrlPath.GetRecoveryLink}`}
  //     recoverPasswordUrl={`/api${ApiUrlPath.RecoverPassword}`}
  //     recoveryTokenName={X_AUTH_TOKEN}
  //     socketPath="/api/socket.io/email"
  //     emailConfirmedEventName={SocketEvent.EnablePasswordRecoveryField}
  //     handleGoBackBtnClick={() => {
  //       setAuthForm(FormName.AuthenticationForm)
  //       window.scrollTo(0, 0)
  //     }}
  //     handleGetRecoveryLinkDone={({ body }) => {
  //       displayInfo((body as { info: string }).info)
  //     }}
  //     handleRecoveryDone={data => {
  //       setAuthForm(FormName.AuthenticationForm)
  //       displaySuccess(data.success)
  //     }}
  //   />
  // )
}
