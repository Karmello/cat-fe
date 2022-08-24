import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import isEmpty from 'lodash/isEmpty'

import { AccountStatus } from 'atw-shared/utils'
import { APP_ICONS, PageKey, ModalName, AppSnackBarType } from 'client/utils'
import { ContextMenu as ReusableContextMenu } from 'client/components'
import { toggleModal, toggleSnackBar } from 'client/store/actions'

import {
  useCurrentQuestionContext,
  useStoreData,
  useGetQuestion,
  usePage,
} from 'client/hooks'

import { copyToClipboard } from './helpers'

const ContextMenu = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const {
    api: { user },
    app: { currentAccountStatus, currentPageKey },
  } = useStoreData()

  const { getPageByKey } = usePage()

  const { isLoading, isContextMenuLoading, isSubmitting } = useCurrentQuestionContext()

  const { data: questionData } = useGetQuestion()

  const question = questionData?.data[0]
  if (!question) return null

  let isDeletable = false
  let isFollowable = false
  let isReportable = false
  let isReanswerable = false

  const isInReanswerMode = false

  if (user) {
    if (currentAccountStatus === AccountStatus.PAID) {
      isDeletable = user._id === question.creatorId && currentPageKey !== PageKey.HomePage
      isFollowable = user._id !== question.creatorId
      isReportable = user._id !== question.creatorId
    }
    isReanswerable = question.voting && !isEmpty(question.voting)
  }

  const menuItems = [
    {
      label: t('question.contextMenu.items.refresh'),
      icon: APP_ICONS.refresh,
      onClick: () => null,
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: t('question.contextMenu.items.reanswer'),
      icon: APP_ICONS.reanswer,
      onClick: () => {
        if (isReanswerable) {
          // setIsInReanswerMode(!isInReanswerMode)
        }
      },
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: t('question.contextMenu.items.share'),
      icon: APP_ICONS.share,
      onClick: () => {
        const href =
          window.location.origin +
          getPageByKey(PageKey.QuestionPage).path +
          '?_id=' +
          question._id
        copyToClipboard(href)
        dispatch(
          toggleSnackBar(
            AppSnackBarType.Success,
            t('question.contextMenu.msgs.linkCopied'),
            {
              text: t('question.contextMenu.msgs.open'),
              href,
            }
          )
        )
      },
    },
    {
      label: question.isFollowedByRequestor
        ? t('question.contextMenu.items.unfollow')
        : t('question.contextMenu.items.follow'),
      icon: question.isFollowedByRequestor ? APP_ICONS.unfollow : APP_ICONS.followed,
      onClick: () => {
        if (isFollowable) {
          if (!question.isFollowedByRequestor) {
            // createFollowRequest(currentQuestion).then(onReqEnd, onReqEnd)
          } else {
            // deleteFollowRequest(currentQuestion).then(onReqEnd, onReqEnd)
          }
        }
      },
      hide: !isFollowable,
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

  if (currentPageKey !== PageKey.QuestionPage) {
    menuItems.push({
      label: t('question.contextMenu.items.close'),
      icon: APP_ICONS.close,
      onClick: () => {
        dispatch(toggleModal(ModalName.QuestionModal, false))
      },
    })
  }

  return (
    <ReusableContextMenu
      label={t('question.contextMenu.label')}
      isDisabled={isLoading || isSubmitting}
      isLoading={isContextMenuLoading}
      items={menuItems}
      style={{ width: 120 }}
    />
  )
}

export default ContextMenu
