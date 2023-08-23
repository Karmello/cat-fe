import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import isEmpty from 'lodash/isEmpty'

import { IQuestion } from 'atw-shared/utils'
import { ContextMenu as ReusableContextMenu } from 'client/components'
import { getAccountStatus, isAccountFull } from 'client/services'
import { useAppContext, useModalDialogContext } from 'client/hooks'
import { useCreateAnswer, useUpdateAnswer } from 'client/api'

type Props = {
  question: IQuestion
  isFetching: boolean
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
}

const ContextMenu = ({
  question,
  isFetching,
  isInReanswerMode,
  setIsInReanswerMode,
}: Props) => {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  const {
    toggleReportQuestionModal,
    toggleTerminateQuestionModal,
    toggleDeleteQuestionModal,
  } = useModalDialogContext()

  const { authUser } = useAppContext()
  const accountStatus = getAccountStatus(authUser)

  const { isLoading: isCreatingAnswer } = useCreateAnswer()
  const { isLoading: isUpdatingAnswer } = useUpdateAnswer()

  let isDeletable = false
  let isTerminatable = false
  let isReportable = false
  let isReanswerable = false

  if (authUser && question) {
    if (isAccountFull(accountStatus)) {
      isDeletable = authUser._id === question.creatorId && pathname !== '/random'
      isTerminatable =
        authUser._id === question.creatorId &&
        !question.terminatedAt &&
        pathname !== '/random'
      isReportable = authUser._id !== question.creatorId
    }
    isReanswerable =
      !question.terminatedAt && question.answeredStats && !isEmpty(question.answeredStats)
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
    isFetching || isCreatingAnswer || isUpdatingAnswer || isInReanswerMode

  return <ReusableContextMenu isDisabled={isDisabled} items={menuItems} />
}

export default ContextMenu
