import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import isEmpty from 'lodash/isEmpty'

import { IQuestion } from 'atw-shared/utils'
import { APP_ICONS, ModalName, State } from 'client/utils'
import { ContextMenu as ReusableContextMenu } from 'client/components'
import { toggleModal } from 'client/store/actions'
import { useGetQuestion } from 'client/api'
import { useStoreData } from 'client/hooks'

type Props = {
  question: IQuestion
  isInReanswerMode: boolean
  setIsInReanswerMode: (isInReanswerMode: boolean) => void
  isDisabled: boolean
}

const ContextMenu = ({
  question,
  isInReanswerMode,
  setIsInReanswerMode,
  isDisabled,
}: Props) => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const { isAccountFull } = useStoreData()

  const { user } = useSelector((state: State) => state.api)
  const { accountStatus } = useSelector((state: State) => state.app)

  const { refetch: refetchQuestion } = useGetQuestion({
    questionId: question._id.toString(),
  })

  let isDeletable = false
  let isTerminatable = false
  let isReportable = false
  let isReanswerable = false

  if (user) {
    if (isAccountFull(accountStatus)) {
      isDeletable = user._id === question.creatorId && pathname !== '/question'
      isTerminatable =
        user._id === question.creatorId &&
        !question.isTerminated &&
        pathname !== '/question'
      isReportable = user._id !== question.creatorId
    }
    isReanswerable =
      !question.isTerminated && question.meta?.voting && !isEmpty(question.meta?.voting)
  }

  const menuItems = [
    {
      label: t('question.contextMenu.items.refresh'),
      icon: APP_ICONS.refresh,
      onClick: () => {
        refetchQuestion()
      },
      hide: isInReanswerMode,
    },
    {
      label: t('question.contextMenu.items.reanswer'),
      icon: APP_ICONS.reanswer,
      onClick: () => {
        if (isReanswerable) {
          setIsInReanswerMode(!isInReanswerMode)
        }
      },
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: t('question.contextMenu.items.report'),
      icon: APP_ICONS.ban,
      onClick: () => {
        if (isReportable) {
          dispatch(toggleModal(ModalName.ReportQuestionModal, true))
        }
      },
      hide: !isReportable,
    },
    {
      label: t('question.contextMenu.items.terminate'),
      icon: APP_ICONS.terminate,
      onClick: () => {
        if (isTerminatable) {
          dispatch(toggleModal(ModalName.TerminateQuestionModal, true))
        }
      },
      hide: !isTerminatable,
    },
    {
      label: t('question.contextMenu.items.delete'),
      icon: APP_ICONS.delete,
      onClick: () => {
        if (isDeletable) {
          dispatch(toggleModal(ModalName.DeleteQuestionModal, true))
        }
      },
      hide: !isDeletable,
    },
  ]

  return (
    <ReusableContextMenu
      label={t('question.contextMenu.label')}
      isDisabled={isDisabled}
      items={menuItems}
      style={{ width: 120 }}
    />
  )
}

export default ContextMenu
