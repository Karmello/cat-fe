import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

import { AppMsgType, IQuestion } from 'cat-shared/utils'
import { AppModalDialog, AppGroup, AppButton } from 'client/ui-building-blocks'
import { Question } from 'client/components'
import { displaySnackBar } from 'client/services'
import { usePage, useModalDialogContext } from 'client/hooks'
import { copyToClipboard } from 'client/helpers'
import { useGetQuestion } from 'client/api'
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
  const { toggleQuestionModal } = useModalDialogContext()

  const questionId = question?._id.toString() || null

  const {
    data: getQuestionData,
    refetch: fetchQuestion,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({
    questionId,
  })

  useEffect(() => {
    if (questionId) {
      refetchQuestion()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId])

  const refetchQuestion = async () => {
    return fetchQuestion().then(res => {
      if (res.isError && res.error?.msg) {
        toggleQuestionModal(false)
        displaySnackBar(res.error.msg)
        setTimeout(() => {
          navigateTo({ path: '/home' })
        })
      }
    })
  }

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
          question={getQuestionData?.data[0] || question}
          isDisabled={isLoadingQuestion || isFetchingQuestion}
        />
      }
      Content={
        <Question
          question={getQuestionData?.data[0] || question}
          isFetchingAnswers={isLoadingQuestion || isFetchingQuestion}
          refetchQuestion={refetchQuestion}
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
