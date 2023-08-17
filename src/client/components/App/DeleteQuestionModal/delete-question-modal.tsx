import { useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Button, Header } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { displaySnackBar } from 'client/services'
import { useDeleteQuestion } from 'client/api'
import { ModalDialog } from 'client/components'
import { useModalDialogContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'

const DeleteQuestionModal = () => {
  const queryClient = useQueryClient()
  const { t } = useTranslation()

  const {
    showDeleteQuestionModal,
    toggleDeleteQuestionModal,
    activeQuestionId,
    toggleQuestionModal,
    setActiveQuestionId,
    setActiveQuestionNo,
  } = useModalDialogContext()

  const { mutateAsync: deleteQuestion, isLoading: isDeleting } = useDeleteQuestion({
    onSuccess: data => {
      toggleDeleteQuestionModal(false)
      toggleQuestionModal(false)
      setActiveQuestionId(null)
      setActiveQuestionNo(undefined)
      if (data?.msg) {
        displaySnackBar(data.msg)
      }
    },
    onError: err => {
      toggleDeleteQuestionModal(false)
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  return useMemo(() => {
    if (!showDeleteQuestionModal) return null

    const onDelete = () => {
      deleteQuestion({
        questionId: activeQuestionId,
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
              loading={isDeleting}
              content={t('common.buttons.delete')}
              onClick={onDelete}
              className={globalStyles.warningBtn}
            />
            <Button
              disabled={isDeleting}
              content={t('common.buttons.cancel')}
              onClick={onCloseClick}
              className={globalStyles.secondaryBtn}
            />
          </>
        )}
      />
    )
  }, [
    showDeleteQuestionModal,
    activeQuestionId,
    isDeleting,
    deleteQuestion,
    t,
    queryClient,
    toggleDeleteQuestionModal,
  ])
}

export default DeleteQuestionModal
