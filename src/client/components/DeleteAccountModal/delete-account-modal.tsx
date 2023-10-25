import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { displaySnackBar } from 'client/services'
import { useGetDeactivationLink } from 'client/api'
import { AppButton, AppModalDialog } from 'client/ui-building-blocks'
import { useModalDialogContext } from 'client/hooks'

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
    <AppModalDialog
      open={showDeleteAccountModal}
      header={{
        iconName: 'warning',
        title: t('app.modals.deleteAccount.header'),
      }}
      onClose={onCancelClick}
      Content={() => (
        <p className={globalStyles.normalWeightText}>
          {t('app.modals.deleteAccount.content')}
        </p>
      )}
      Actions={() => {
        return (
          <>
            <AppButton
              variant="warning"
              text={t('common.buttons.proceed')}
              loading={isFetching}
              onClick={onProceedClick}
            />
            <AppButton
              variant="secondary"
              text={t('common.buttons.cancel')}
              disabled={isFetching}
              onClick={onCancelClick}
            />
          </>
        )
      }}
    />
  )
}

export default DeleteAccountModal
