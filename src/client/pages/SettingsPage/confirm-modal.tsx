import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Modal, Header, Button, Icon, Segment, Form, Loader } from 'semantic-ui-react'

import { ModalName, AppSnackBarType } from 'client/utils'
import { toggleModal, toggleSnackBar } from 'client/store/actions'
import { useStoreData } from 'client/hooks'

type Props = {
  header?: string
  snackBarMsg?: string
  onProceedRequest: () => Promise<unknown>
  children: (showModal: () => void) => void
}

const ConfirmModal = ({ header, snackBarMsg, onProceedRequest, children }: Props) => {
  const { t } = useTranslation()

  const {
    modal: {
      [ModalName.ConfirmModal]: { open },
    },
  } = useStoreData()
  const dispatch = useDispatch()
  const [makingRequest, setMakingRequest] = useState<boolean>(false)

  const showModal = () => dispatch(toggleModal(ModalName.ConfirmModal, true))
  const hideModal = () =>
    !makingRequest && dispatch(toggleModal(ModalName.ConfirmModal, false))
  const onRequestDone = () => {
    setMakingRequest(false)
    hideModal()
    if (snackBarMsg) dispatch(toggleSnackBar(AppSnackBarType.Info, snackBarMsg))
  }

  const onProceedClick = () => {
    setMakingRequest(true)
    onProceedRequest().then(onRequestDone).catch(onRequestDone)
  }

  children(showModal)

  return (
    <Modal size="tiny" open={open} onClose={hideModal}>
      <Header icon={<Icon name="warning sign" color="red" />} content={header || ''} />
      <Modal.Content>
        {makingRequest ? (
          <Segment basic padded>
            <Form loading={true}>
              <Loader />
            </Form>
          </Segment>
        ) : (
          t('app.modals.confirm.content')
        )}
      </Modal.Content>
      <Modal.Actions>
        <Button.Group>
          <Button
            content={t('common.buttons.cancel')}
            onClick={hideModal}
            disabled={makingRequest}
          />
          <Button
            content={t('common.buttons.proceed')}
            onClick={onProceedClick}
            disabled={makingRequest}
            color="red"
          />
        </Button.Group>
      </Modal.Actions>
    </Modal>
  )
}

export default ConfirmModal
