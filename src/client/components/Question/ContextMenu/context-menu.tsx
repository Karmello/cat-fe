import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import isEmpty from 'lodash/isEmpty'

import { IQuestion, AppMsgType } from 'atw-shared/utils'
import { APP_ICONS, ModalName, State } from 'client/utils'
import { ContextMenu as ReusableContextMenu } from 'client/components'
import { toggleModal, toggleSnackBar } from 'client/store/actions'
import { useSnackBar } from 'client/hooks'
import { useGetQuestion, useFollowQuestion, useUnfollowQuestion } from 'client/api'
import { useStoreData } from 'client/hooks'

import { copyToClipboard } from './helpers'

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
  const { displaySnackBar } = useSnackBar()
  const { isAccountFull } = useStoreData()

  const { user } = useSelector((state: State) => state.api)
  const { accountStatus } = useSelector((state: State) => state.app)

  const { refetch: refetchQuestion } = useGetQuestion({
    questionId: question._id.toString(),
  })

  const { mutate: followQuestion, isLoading: isLoadingFollowQuestion } =
    useFollowQuestion({
      onSuccess: () => {
        refetchQuestion()
      },
      onError: err => {
        if (err?.msg) {
          displaySnackBar(err.msg)
        }
      },
    })

  const { mutate: unfollowQuestion, isLoading: isLoadingUnfollowQuestion } =
    useUnfollowQuestion({
      onSuccess: () => {
        refetchQuestion()
      },
      onError: err => {
        if (err?.msg) {
          displaySnackBar(err.msg)
        }
      },
    })

  let isDeletable = false
  let isTerminatable = false
  let isFollowable = false
  let isReportable = false
  let isReanswerable = false

  if (user) {
    if (isAccountFull(accountStatus)) {
      isDeletable = user._id === question.creatorId && pathname !== '/question'
      isTerminatable =
        user._id === question.creatorId &&
        !question.isTerminated &&
        pathname !== '/question'
      isFollowable = user._id !== question.creatorId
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
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: question.meta?.isFollowedByRequestor
        ? t('question.contextMenu.items.unfollow')
        : t('question.contextMenu.items.follow'),
      icon: question.meta?.isFollowedByRequestor
        ? APP_ICONS.unfollow
        : APP_ICONS.followed,
      onClick: () => {
        if (isFollowable) {
          if (!question.meta?.isFollowedByRequestor) {
            followQuestion({ questionId: String(question?._id) })
          } else {
            unfollowQuestion({ questionId: String(question?._id) })
          }
        }
      },
      hide: !isFollowable,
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
      label: t('question.contextMenu.items.share'),
      icon: APP_ICONS.share,
      onClick: () => {
        const href = window.location.origin + '/question?_id=' + question._id
        copyToClipboard(href)
        dispatch(
          toggleSnackBar(AppMsgType.Success, t('question.contextMenu.msgs.linkCopied'), {
            text: t('question.contextMenu.msgs.open'),
            href,
          })
        )
      },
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
      isLoading={isLoadingFollowQuestion || isLoadingUnfollowQuestion}
      items={menuItems}
      style={{ width: 120 }}
    />
  )
}

export default ContextMenu
