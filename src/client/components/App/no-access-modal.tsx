import { useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Icon, Modal, Button } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { AccountStatus } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { useStoreData } from 'client/hooks'

const NoAccessModal = () => {
  const { t } = useTranslation()

  const {
    app: { accountStatus },
    modal,
  } = useStoreData()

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
    const onClose = () => dispatch(toggleModal(ModalName.NoAccessModal, false))
    const icon = <Icon name="lock" color="red" style={{ marginRight: 10 }} />

    return (
      <Modal
        size="tiny"
        open={modal.NO_ACCESS_MODAL.open}
        onClose={onClose}
        centered={true}
      >
        <Modal.Header>
          {icon}
          {t('app.modals.noAccess.header')}
        </Modal.Header>
        <Modal.Content>{MSG_TEXT[accountStatus]}</Modal.Content>
        <Modal.Actions>
          <Button.Group>
            <Button content={t('common.buttons.close')} onClick={onClose} />
          </Button.Group>
        </Modal.Actions>
      </Modal>
    )
  }, [modal.NO_ACCESS_MODAL.open, accountStatus, MSG_TEXT, dispatch, t])
}

export default NoAccessModal
