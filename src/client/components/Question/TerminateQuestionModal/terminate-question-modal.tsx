import { useQueryClient } from '@tanstack/react-query'
import { Button } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'

import { displaySnackBar } from 'client/services'
import { useTerminateQuestion } from 'client/api'
import { ModalDialog } from 'client/ui-building-blocks'
import { useModalDialogContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'

type Props = {
  questionId: string
  refetchQuestion: () => void
}

const TerminateQuestionModal = ({ questionId, refetchQuestion }: Props) => {
  const queryClient = useQueryClient()
  const { t } = useTranslation()

  const { showTerminateQuestionModal, toggleTerminateQuestionModal } =
    useModalDialogContext()

  const { mutateAsync: terminateQuestion, isLoading: isTerminating } =
    useTerminateQuestion({
      onSuccess: data => {
        toggleTerminateQuestionModal(false)
        if (data?.msg) {
          displaySnackBar(data.msg)
        }
        refetchQuestion()
      },
      onError: err => {
        toggleTerminateQuestionModal(false)
        if (err?.msg) {
          displaySnackBar(err.msg)
        }
      },
    })

  if (!showTerminateQuestionModal) return null

  const onTerminate = () => {
    terminateQuestion({
      questionId,
    }).catch(() => null)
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
        <p className={globalStyles.normalWeightText}>
          {t('app.modals.terminateQuestion.description')}
        </p>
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
}

export default TerminateQuestionModal
