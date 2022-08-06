import { useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Icon, Modal, Button } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { AccountStatus } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { useStoreData } from 'client/hooks'

const NoAccessModal = () => {
  const { t } = useTranslation('app.modals')

  const {
    app: { currentAccountStatus },
    modal: {
      [ModalName.NoAccessModal]: { open },
    },
  } = useStoreData()

  const dispatch = useDispatch()
  const onClose = () => dispatch(toggleModal(ModalName.NoAccessModal, false))

  const icon = <Icon name="lock" color="red" style={{ marginRight: 10 }} />

  const MSG_TEXT = useMemo(() => {
    return {
      [AccountStatus.UNKNOWN]: t('noAccess.description.actionNotAllowedReasonOne'),
      [AccountStatus.CREATED]: t('noAccess.description.actionNotAllowedReasonTwo'),
      [AccountStatus.CONFIRMED]: t('noAccess.description.actionNotAllowedReasonThree'),
    }
  }, [])

  return useMemo(() => {
    return (
      <Modal
        size="mini"
        open={open}
        onClose={onClose}
        centered={true}
        style={{
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      >
        <Modal.Header>
          {icon}
          {t('noAccess.header')}
        </Modal.Header>
        <Modal.Content>{MSG_TEXT[currentAccountStatus]}</Modal.Content>
        <Modal.Actions>
          <Button.Group>
            <Button content={t('modals.buttons.close')} onClick={onClose} />
          </Button.Group>
        </Modal.Actions>
      </Modal>
    )
  }, [open, currentAccountStatus])
}

export default NoAccessModal
