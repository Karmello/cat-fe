import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { AccountStatus } from 'atw-shared/utils'
import { AppButton, AppModalDialog, AppParagraph } from 'client/ui-building-blocks'
import { useAppContext, useModalDialogContext } from 'client/hooks'
import { getAccountStatus } from 'client/services'

const NoAccessModal = () => {
  const { t } = useTranslation()

  const { authUser } = useAppContext()
  const accountStatus = getAccountStatus(authUser)

  const { showNoAccessModal, toggleNoAccessModal } = useModalDialogContext()

  const MSG_TEXT = useMemo(() => {
    return {
      [AccountStatus.UNKNOWN]: t(
        'app.modals.noAccess.description.actionNotAllowedReasonOne'
      ),
      [AccountStatus.CREATED]: t(
        'app.modals.noAccess.description.actionNotAllowedReasonTwo'
      ),
      [AccountStatus.CONFIRMED]: t(
        'app.modals.noAccess.description.actionNotAllowedReasonThree'
      ),
    }
  }, [t])

  const onClose = () => {
    toggleNoAccessModal(false)
  }

  return (
    <AppModalDialog
      open={showNoAccessModal}
      header={{
        iconName: 'password',
        title: t('app.modals.noAccess.header'),
      }}
      onClose={onClose}
      Content={<AppParagraph text={MSG_TEXT[accountStatus]} />}
      Actions={
        <AppButton
          variant="secondary"
          text={t('common.buttons.close')}
          onClick={onClose}
        />
      }
    />
  )
}

export default NoAccessModal
