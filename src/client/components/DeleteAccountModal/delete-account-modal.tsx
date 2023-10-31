import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { displaySnackBar } from 'client/services'
import { useGetDeactivationLink } from 'client/api'
import { useModalDialogContext } from 'client/hooks'

import {
  AppButton,
  AppButtonGroup,
  AppHeader,
  AppModalDialog,
  AppParagraph,
} from 'client/ui-building-blocks'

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
      onClose={onCancelClick}
      Header={
        <AppHeader
          text={t('app.modals.deleteAccount.header')}
          iconName="warning"
          size="large"
          dividing
        />
      }
      Content={<AppParagraph text={t('app.modals.deleteAccount.content')} />}
      Actions={
        <AppButtonGroup centered>
          <AppButton
            variant="warning"
            text={t('common.buttons.proceed')}
            loading={isFetching}
            onClick={onProceedClick}
          />
          <AppButton
            variant="blank"
            text={t('common.buttons.cancel')}
            disabled={isFetching}
            onClick={onCancelClick}
          />
        </AppButtonGroup>
      }
    />
  )
}

export default DeleteAccountModal
