import DeleteQuestionModal from './DeleteQuestionModal/delete-question-modal'
import TerminateQuestionModal from './TerminateQuestionModal/terminate-question-modal'
import ReportQuestionModal from './ReportQuestionModal/report-question-modal'

type Props = {
  questionId: string
}

const QuestionContextModals = ({ questionId }: Props) => {
  return (
    <>
      <DeleteQuestionModal questionId={questionId} />
      <TerminateQuestionModal questionId={questionId} />
      <ReportQuestionModal questionId={questionId} />
    </>
  )
}

export default QuestionContextModals
