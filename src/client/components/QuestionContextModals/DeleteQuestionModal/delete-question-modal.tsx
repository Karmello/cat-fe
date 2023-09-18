import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { Button, Header } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'

import { displaySnackBar } from 'client/services'
import { useDeleteQuestion } from 'client/api'
import { ModalDialog } from 'client/ui-building-blocks'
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
    <ModalDialog
      open={showDeleteQuestionModal}
      iconName="remove"
      title={t('app.modals.deleteQuestion.header')}
      onClose={onCloseClick}
      Content={() => (
        <Header as="h4" className={globalStyles.normalWeightText}>
          {t('app.modals.deleteQuestion.description')}
        </Header>
      )}
      Actions={() => (
        <>
          <Button
            disabled={isDeleting}
            content={t('common.buttons.cancel')}
            onClick={onCloseClick}
            className={globalStyles.secondaryBtn}
          />
          <Button
            loading={isDeleting}
            content={t('common.buttons.delete')}
            onClick={onDelete}
            className={globalStyles.warningBtn}
          />
        </>
      )}
    />
  )
}

export default DeleteQuestionModal
