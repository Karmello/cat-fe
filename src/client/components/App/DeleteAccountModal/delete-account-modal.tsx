import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { displaySnackBar } from 'client/services'
import { useGetDeactivationLink } from 'client/api'
import { ModalDialog } from 'client/ui-building-blocks'
import { useModalDialogContext } from 'client/hooks'

import { Button, Header } from 'client/semantic-imports'
import globalStyles from 'src/client/styles/globals.module.scss'

const DeleteAccountModal = () => {
  const queryClient = useQueryClient()
  const { t } = useTranslation()

  const { showDeleteAccountModal, toggleDeleteAccountModal } = useModalDialogContext()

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
      toggleDeleteAccountModal(false)
    }
  }

  const onProceedClick = () => {
    getDeactivationLink()
  }

  return (
    <ModalDialog
      open={showDeleteAccountModal}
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
              content={t('common.buttons.cancel')}
              onClick={onCancelClick}
              disabled={isFetching}
              className={globalStyles.secondaryBtn}
            />
            <Button
              content={t('common.buttons.proceed')}
              onClick={onProceedClick}
              loading={isFetching}
              className={globalStyles.warningBtn}
            />
          </>
        )
      }}
    />
  )
}

export default DeleteAccountModal
