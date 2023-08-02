import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { Header, Button } from 'semantic-ui-react'

import { ModalName, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { useSnackBar } from 'client/hooks'
import { useGetDeactivationLink } from 'client/api'
import { ModalDialog } from 'client/components'

import globalStyles from 'src/client/styles/globals.module.scss'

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
    <ModalDialog
      open={isDeleteAccountModalOpen}
      iconName="warning sign"
      title={t('app.modals.deleteAccount.header')}
      onClose={onCancelClick}
      Content={() => (
        <Header as="h4" className={globalStyles.normalWeightText}>
          {t('app.modals.deleteAccount.content')}
        </Header>
      )}
      Actions={() => {
        return (
          <>
            <Button
              content={t('common.buttons.proceed')}
              onClick={onProceedClick}
              loading={isFetching}
              className={globalStyles.warningBtn}
            />
            <Button
              content={t('common.buttons.cancel')}
              onClick={onCancelClick}
              disabled={isFetching}
              className={globalStyles.secondaryBtn}
            />
          </>
        )
      }}
    />
  )
}

export default DeleteAccountModal
