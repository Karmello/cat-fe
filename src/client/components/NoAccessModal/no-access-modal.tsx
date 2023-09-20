import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { AccountStatus } from 'atw-shared/utils'
import { ModalDialog } from 'client/ui-building-blocks'
import { useAppContext, useModalDialogContext } from 'client/hooks'
import { getAccountStatus } from 'client/services'
import { Button, Header } from 'client/semantic-imports'

import globalStyles from 'src/client/styles/globals.module.scss'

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

  return useMemo(() => {
    const onClose = () => {
      toggleNoAccessModal(false)
    }

    return (
      <ModalDialog
        open={showNoAccessModal}
        iconName="lock"
        title={t('app.modals.noAccess.header')}
        onClose={onClose}
        Content={() => (
          <Header as="h4" className={globalStyles.normalWeightText}>
            {MSG_TEXT[accountStatus]}
          </Header>
        )}
        Actions={() => (
          <Button
            className={globalStyles.secondaryBtn}
            content={t('common.buttons.close')}
            onClick={onClose}
          />
        )}
      />
    )
  }, [showNoAccessModal, toggleNoAccessModal, accountStatus, MSG_TEXT, t])
}

export default NoAccessModal
