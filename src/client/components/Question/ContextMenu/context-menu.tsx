import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import isEmpty from 'lodash/isEmpty'

import { ModalName, State } from 'client/utils'
import { ContextMenu as ReusableContextMenu } from 'client/components'
import { toggleModal } from 'client/store/actions'
import { isAccountFull } from 'client/services'
import { useAppContext, useQuestionContext } from 'client/hooks'
import { useCreateAnswer, useUpdateAnswer } from 'client/api'

const ContextMenu = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { pathname } = useLocation()

  const { authUser } = useAppContext()

  const { accountStatus } = useSelector((state: State) => state.app)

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
          dispatch(toggleModal(ModalName.ReportQuestionModal, true))
        }
      },
      hide: !isReportable,
    },
    {
      label: t('question.contextMenu.items.terminate'),
      onClick: () => {
        if (isTerminatable) {
          dispatch(toggleModal(ModalName.TerminateQuestionModal, true))
        }
      },
      hide: !isTerminatable,
    },
    {
      label: t('question.contextMenu.items.delete'),
      onClick: () => {
        if (isDeletable) {
          dispatch(toggleModal(ModalName.DeleteQuestionModal, true))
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
