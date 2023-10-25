import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { displaySnackBar } from 'client/services'
import { useDeleteQuestion } from 'client/api'
import { AppButton, AppModalDialog } from 'client/ui-building-blocks'
import { useAppContext, useModalDialogContext, usePage } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  questionId: string
}

const DeleteQuestionModal = ({ questionId }: Props) => {
  const queryClient = useQueryClient()
  const { t } = useTranslation()
  const { pathname } = useLocation()

  const { navigateTo, goToCleanRoute } = usePage()
  const { setListActiveQuestionId } = useAppContext()
  const { showDeleteQuestionModal, toggleDeleteQuestionModal } = useModalDialogContext()

  const { mutateAsync: deleteQuestion, isLoading: isDeleting } = useDeleteQuestion({
    onSuccess: data => {
      setListActiveQuestionId(null)
      toggleDeleteQuestionModal(false)
      if (data?.msg) {
        displaySnackBar(data.msg)
      }
      setTimeout(() => {
        if (pathname === '/question') {
          navigateTo({ path: '/browse' })
        } else {
          goToCleanRoute(true)
        }
      })
    },
    onError: err => {
      setListActiveQuestionId(null)
      toggleDeleteQuestionModal(false)
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  if (!showDeleteQuestionModal) return null

  const onDelete = () => {
    deleteQuestion({
      questionId,
    })
  }

  const onCloseClick = () => {
    if (!queryClient.isFetching() && !queryClient.isMutating()) {
      toggleDeleteQuestionModal(false)
    }
  }

  return (
    <AppModalDialog
      open={showDeleteQuestionModal}
      header={{
        iconName: 'remove',
        title: t('app.modals.deleteQuestion.header'),
      }}
      onClose={onCloseClick}
      Content={() => (
        <p className={globalStyles.normalWeightText}>
          {t('app.modals.deleteQuestion.description')}
        </p>
      )}
      Actions={() => (
        <>
          <AppButton
            variant="warning"
            text={t('common.buttons.delete')}
            loading={isDeleting}
            onClick={onDelete}
          />
          <AppButton
            variant="secondary"
            text={t('common.buttons.cancel')}
            disabled={isDeleting}
            onClick={onCloseClick}
          />
        </>
      )}
    />
  )
}

export default DeleteQuestionModal
