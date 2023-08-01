import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useQueryClient } from '@tanstack/react-query'
import { Button, Header } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { ModalName, State } from 'client/utils'
import { useSnackBar } from 'client/hooks'
import { useTerminateQuestion, useGetQuestion } from 'client/api'
import { toggleModal } from 'client/store/actions'
import { ModalDialog } from 'client/components'

import globalStyles from 'src/client/styles/globals.module.scss'

const TerminateQuestionModal = () => {
  const queryClient = useQueryClient()
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()

  const isTerminateQuestionModalOpen = useSelector(
    (state: State) => state.modal.TERMINATE_QUESTION_MODAL
  ).open

  const questionId = useSelector((state: State) => state.modal.QUESTION_MODAL.questionId)

  const { refetch: refetchQuestion } = useGetQuestion({ questionId })

  const { mutateAsync: terminateQuestion, isLoading: isTerminating } =
    useTerminateQuestion({
      onSuccess: data => {
        refetchQuestion()
        dispatch(toggleModal(ModalName.TerminateQuestionModal, false))
        if (data?.msg) {
          displaySnackBar(data.msg)
        }
      },
      onError: err => {
        dispatch(toggleModal(ModalName.TerminateQuestionModal, false))
        if (err?.msg) {
          displaySnackBar(err.msg)
        }
      },
    })

  return useMemo(() => {
    if (!isTerminateQuestionModalOpen) return null

    const onTerminate = () => {
      terminateQuestion({
        questionId,
      })
    }

    const onCloseClick = () => {
      if (!queryClient.isFetching() && !queryClient.isMutating()) {
        dispatch(toggleModal(ModalName.TerminateQuestionModal, false))
      }
    }

    return (
      <ModalDialog
        open={isTerminateQuestionModalOpen}
        iconName="stop circle outline"
        title={t('app.modals.terminateQuestion.header')}
        onClose={onCloseClick}
        Content={() => (
          <Header as="h4" className={globalStyles.normalWeightText}>
            {t('app.modals.terminateQuestion.description')}
          </Header>
        )}
        Actions={() => (
          <>
            <Button
              loading={isTerminating}
              content={t('common.buttons.terminate')}
              onClick={onTerminate}
              className={globalStyles.warningBtn}
            />
            <Button
              disabled={isTerminating}
              content={t('common.buttons.cancel')}
              onClick={onCloseClick}
              className={globalStyles.secondaryBtn}
            />
          </>
        )}
      />
    )
  }, [
    isTerminateQuestionModalOpen,
    questionId,
    isTerminating,
    terminateQuestion,
    dispatch,
    t,
    queryClient,
  ])
}

export default TerminateQuestionModal
