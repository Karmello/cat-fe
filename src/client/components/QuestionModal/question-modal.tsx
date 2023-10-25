import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Question } from 'client/components'
import { useModalDialogContext, usePage } from 'client/hooks'
import { AppButton, AppModalDialog } from 'client/ui-building-blocks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

type Props = {
  questionsData?: TQuestionsData
  questionId: string
}

const QuestionModal = ({ questionsData, questionId }: Props) => {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const { navigateTo } = usePage()
  const { showQuestionModal } = useModalDialogContext()

  const handleClose = () => {
    navigateTo({ path: pathname, preventScroll: true })
  }

  if (!questionId) {
    return null
  }

  return (
    <AppModalDialog
      id="question-modal"
      open={showQuestionModal}
      size="large"
      onClose={handleClose}
      Content={() => <Question questionId={questionId} questionsData={questionsData} />}
      Actions={() => (
        <AppButton
          // variant="secondary"
          size="small"
          text={t('common.buttons.close')}
          onClick={handleClose}
          fullWidth
        />
      )}
    />
  )
}

export default QuestionModal
