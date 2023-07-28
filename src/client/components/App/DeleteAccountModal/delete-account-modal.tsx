import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { Modal, Header, Button, Icon, Segment, Form, Loader } from 'semantic-ui-react'

import { ModalName, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { useSnackBar } from 'client/hooks'
import { useGetDeactivationLink } from 'client/api'

const DeleteAccountModal = () => {
  const queryClient = useQueryClient()
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { displaySnackBar } = useSnackBar()

  const isDeleteAccountModalOpen = useSelector(
    (state: State) => state.modal.DELETE_ACCOUNT_MODAL
  ).open

  const { isFetching, refetch: getDeactivationLink } = useGetDeactivationLink({
    onSuccess: data => {
      onCancelClick()
      if (data?.msg) {
        displaySnackBar(data.msg)
      }
    },
    onError: err => {
      onCancelClick()
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const onCancelClick = () => {
    if (!queryClient.isFetching() && !queryClient.isMutating()) {
      dispatch(toggleModal(ModalName.DeleteAccountModal, false))
    }
  }

  const onProceedClick = () => {
    getDeactivationLink()
  }

  return (
    <Modal size="tiny" open={isDeleteAccountModalOpen} onClose={onCancelClick}>
      <Header
        icon={<Icon name="warning sign" color="red" />}
        content={t('app.modals.deleteAccount.header')}
      />
      <Modal.Content>
        {isFetching ? (
          <Segment basic padded>
            <Form loading={true}>
              <Loader />
            </Form>
          </Segment>
        ) : (
          t('app.modals.deleteAccount.content')
        )}
      </Modal.Content>
      <Modal.Actions>
        <Button.Group>
          <Button
            content={t('common.buttons.cancel')}
            onClick={onCancelClick}
            disabled={isFetching}
          />
          <Button
            content={t('common.buttons.proceed')}
            color="red"
            onClick={onProceedClick}
            disabled={isFetching}
          />
        </Button.Group>
      </Modal.Actions>
    </Modal>
  )
}

export default DeleteAccountModal
