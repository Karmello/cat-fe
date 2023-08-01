import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useQueryClient } from '@tanstack/react-query'
import { Button, Header } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { ModalName, State } from 'client/utils'
import { useSnackBar } from 'client/hooks'
import { useDeleteQuestion } from 'client/api'
import { toggleModal } from 'client/store/actions'
import { ModalDialog } from 'client/components'

import globalStyles from 'src/client/styles/globals.module.scss'

const DeleteQuestionModal = () => {
  const queryClient = useQueryClient()
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()

  const isDeleteQuestionModalOpen = useSelector(
    (state: State) => state.modal.DELETE_QUESTION_MODAL
  ).open

  const questionId = useSelector((state: State) => state.modal.QUESTION_MODAL.questionId)

  const { mutateAsync: deleteQuestion, isLoading: isDeleting } = useDeleteQuestion({
    onSuccess: data => {
      dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
      if (data?.msg) {
        displaySnackBar(data.msg)
      }
    },
    onError: err => {
      dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  return useMemo(() => {
    if (!isDeleteQuestionModalOpen) return null

    const onDelete = () => {
      deleteQuestion({
        questionId,
      })
    }

    const onCloseClick = () => {
      if (!queryClient.isFetching() && !queryClient.isMutating()) {
        dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
      }
    }

    return (
      <ModalDialog
        open={isDeleteQuestionModalOpen}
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
    isDeleteQuestionModalOpen,
    questionId,
    isDeleting,
    deleteQuestion,
    dispatch,
    t,
    queryClient,
  ])
}

export default DeleteQuestionModal
