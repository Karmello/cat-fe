import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import isEmpty from 'lodash/isEmpty'

import { ContextMenu as ReusableContextMenu } from 'client/components'
import { getAccountStatus, isAccountFull } from 'client/services'
import { useAppContext, useQuestionContext, useModalDialogContext } from 'client/hooks'
import { useCreateAnswer, useUpdateAnswer } from 'client/api'

const ContextMenu = () => {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  const {
    toggleReportQuestionModal,
    toggleTerminateQuestionModal,
    toggleDeleteQuestionModal,
  } = useModalDialogContext()

  const { authUser } = useAppContext()
  const accountStatus = getAccountStatus(authUser)

  const { currentQuestion, isInReanswerMode, setIsInReanswerMode, isMakingRequest } =
    useQuestionContext()

  const { isLoading: isCreatingAnswer } = useCreateAnswer()
  const { isLoading: isUpdatingAnswer } = useUpdateAnswer()

  let isDeletable = false
  let isTerminatable = false
  let isReportable = false
  let isReanswerable = false

  if (authUser) {
    if (isAccountFull(accountStatus)) {
      isDeletable = authUser._id === currentQuestion.creatorId && pathname !== '/question'
      isTerminatable =
        authUser._id === currentQuestion.creatorId &&
        !currentQuestion.terminatedAt &&
        pathname !== '/question'
      isReportable = authUser._id !== currentQuestion.creatorId
    }
    isReanswerable =
      !currentQuestion.terminatedAt &&
      currentQuestion.answeredStats &&
      !isEmpty(currentQuestion.answeredStats)
  }

  const menuItems = [
    {
      label: t('question.contextMenu.items.reanswer'),
      onClick: () => {
        if (isReanswerable) {
          setIsInReanswerMode(!isInReanswerMode)
        }
      },
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: t('question.contextMenu.items.report'),
      onClick: () => {
        if (isReportable) {
          toggleReportQuestionModal(true)
        }
      },
      hide: !isReportable,
    },
    {
      label: t('question.contextMenu.items.terminate'),
      onClick: () => {
        if (isTerminatable) {
          toggleTerminateQuestionModal(true)
        }
      },
      hide: !isTerminatable,
    },
    {
      label: t('question.contextMenu.items.delete'),
      onClick: () => {
        if (isDeletable) {
          toggleDeleteQuestionModal(true)
        }
      },
      hide: !isDeletable,
    },
  ]

  const isDisabled =
    isMakingRequest || isCreatingAnswer || isUpdatingAnswer || isInReanswerMode

  return <ReusableContextMenu isDisabled={isDisabled} items={menuItems} />
}

export default ContextMenu
