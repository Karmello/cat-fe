import { useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Button, Header } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { AccountStatus } from 'atw-shared/utils'
import { ModalDialog } from 'client/components'
import { useAppContext, useModalDialogContext } from 'client/hooks'
import { getAccountStatus } from 'client/services'

import globalStyles from 'src/client/styles/globals.module.scss'

const NoAccessModal = () => {
  const { t } = useTranslation()

  const { authUser } = useAppContext()
  const accountStatus = getAccountStatus(authUser)

  const { showNoAccessModal, toggleNoAccessModal } = useModalDialogContext()

  const dispatch = useDispatch()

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
  }, [showNoAccessModal, accountStatus, MSG_TEXT, dispatch, t])
}

export default NoAccessModal
