import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

import { AppMsgType, IQuestion } from 'cat-shared/utils'
import { AppModalDialog, AppGroup, AppButton } from 'client/ui-building-blocks'
import { Question } from 'client/components'
import { displaySnackBar } from 'client/services'
import { usePage, useQuestion } from 'client/hooks'
import { copyToClipboard } from 'client/helpers'
import { type TGetQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import { QuestionModalHeader } from './QuestionModalHeader'

type Props = {
  questionsData?: TGetQuestionsData
  question: IQuestion | null
  open: boolean
  loading?: boolean
}

const QuestionModal = ({
  questionsData = { count: 0, data: [] },
  question = null,
  open,
  loading = false,
}: Props) => {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  const { navigateTo } = usePage()

  const questionId = question?._id.toString() || null

  const {
    question: questionData,
    isQuestionBeingFetched,
    isQuestionBeingSubmitted,
    handleQuestionSubmission,
  } = useQuestion(questionId)

  const onCopyLinkBtnClick = () => {
    const href = window.location.origin + '/question?_id=' + question._id
    copyToClipboard(href)
    displaySnackBar({
      type: AppMsgType.Info,
      text: t('question.contextMenu.msgs.linkCopied'),
    })
  }

  const onOpenBtnClick = () => {
    const href = window.location.origin + '/question?_id=' + question._id
    window.open(href)
  }

  const onClose = () => {
    navigateTo({ path: pathname, preventScroll: true })
  }

  return (
    <AppModalDialog
      open={open}
      loading={loading}
      size="small"
      onClose={onClose}
      Header={
        <QuestionModalHeader
          questionsData={questionsData}
          question={questionData || question}
          isDisabled={isQuestionBeingFetched || isQuestionBeingSubmitted}
        />
      }
      Content={
        <Question
          question={questionData || question}
          isBeingSubmitted={isQuestionBeingSubmitted}
          areResultsBeingLoaded={!questionData || isQuestionBeingFetched}
          handleQuestionSubmission={handleQuestionSubmission}
        />
      }
      Actions={
        <AppGroup
          fullWidth="mobile"
          alignment="horizontal"
          position="right"
          gapSize="xsmall"
        >
          <AppButton
            text={t('common.buttons.copyLink')}
            disabled={!question}
            iconName="COPY_OUTLINE"
            onClick={onCopyLinkBtnClick}
            size="small"
            variant="blank"
          />
          <AppButton
            text={t('common.buttons.newTab')}
            disabled={!question}
            iconName="SHARE_SQUARE"
            onClick={onOpenBtnClick}
            size="small"
            variant="blank"
          />
          <AppButton
            variant="dark"
            text={t('common.buttons.close')}
            onClick={onClose}
            size="small"
          />
        </AppGroup>
      }
    />
  )
}

export default QuestionModal
