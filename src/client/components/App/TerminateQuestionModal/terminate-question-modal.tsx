import { useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Button, Header } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { displaySnackBar } from 'client/services'
import { useTerminateQuestion, useGetQuestion } from 'client/api'
import { ModalDialog } from 'client/components'
import { useModalDialogContext, useQuestionContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'

const TerminateQuestionModal = () => {
  const queryClient = useQueryClient()
  const { t } = useTranslation()

  const { currentQuestion } = useQuestionContext()

  const { showTerminateQuestionModal, toggleTerminateQuestionModal, activeQuestionId } =
    useModalDialogContext()

  const { refetch: refetchQuestion } = useGetQuestion({
    questionId: activeQuestionId || currentQuestion?._id.toString(),
  })

  const { mutateAsync: terminateQuestion, isLoading: isTerminating } =
    useTerminateQuestion({
      onSuccess: data => {
        refetchQuestion()
        toggleTerminateQuestionModal(false)
        if (data?.msg) {
          displaySnackBar(data.msg)
        }
      },
      onError: err => {
        toggleTerminateQuestionModal(false)
        if (err?.msg) {
          displaySnackBar(err.msg)
        }
      },
    })

  return useMemo(() => {
    if (!showTerminateQuestionModal) return null

    const onTerminate = () => {
      terminateQuestion({
        questionId: activeQuestionId || currentQuestion._id.toString(),
      })
    }

    const onCloseClick = () => {
      if (!queryClient.isFetching() && !queryClient.isMutating()) {
        toggleTerminateQuestionModal(false)
      }
    }

    return (
      <ModalDialog
        open={showTerminateQuestionModal}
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
    currentQuestion?._id,
    toggleTerminateQuestionModal,
    showTerminateQuestionModal,
    activeQuestionId,
    isTerminating,
    terminateQuestion,
    t,
    queryClient,
  ])
}

export default TerminateQuestionModal
