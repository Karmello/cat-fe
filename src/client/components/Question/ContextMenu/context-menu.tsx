import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import isEmpty from 'lodash/isEmpty'

import { AccountStatus, IQuestion, Filter } from 'atw-shared/utils'
import { APP_ICONS, PageKey, ModalName, AppSnackBarType, FormName } from 'client/utils'
import { ContextMenu as ReusableContextMenu } from 'client/components'
import { toggleModal, toggleSnackBar } from 'client/store/actions'

import {
  useCurrentQuestionContext,
  useStoreData,
  useGetQuestion,
  useGetQuestions,
  usePage,
  useFollowQuestion,
  useUnfollowQuestion,
} from 'client/hooks'

import { copyToClipboard } from './helpers'

type Props = {
  question: IQuestion
}

const ContextMenu = ({ question }: Props) => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const {
    api: { user },
    app: { currentAccountStatus, currentPageKey },
    form,
  } = useStoreData()

  const { getPageByKey } = usePage()
  const { isLoading, isFetching, refetch, data: questionData } = useGetQuestion()
  const { refetch: refetchQuestions } = useGetQuestions()

  const { refetch: followQuestion, isFetching: isFetchingFollowQuestion } =
    useFollowQuestion(String(questionData?.data[0]._id))

  const { refetch: unfollowQuestion, isFetching: isFetchingUnfollowQuestion } =
    useUnfollowQuestion(String(questionData?.data[0]._id))

  const { isSubmitting, isInReanswerMode, setIsInReanswerMode } =
    useCurrentQuestionContext()

  let isDeletable = false
  let isFollowable = false
  let isReportable = false
  let isReanswerable = false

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
      onClick: () => {
        refetch()
      },
      hide: !isReanswerable || isInReanswerMode,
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
            followQuestion().then(() => {
              refetch()
            })
          } else {
            unfollowQuestion().then(() => {
              if (
                currentPageKey === PageKey.BrowseQuestionsPage &&
                form[FormName.BrowseQuestionsForm].filter === Filter.Followed
              ) {
                setTimeout(() => {
                  dispatch(toggleModal(ModalName.QuestionModal, false, null))
                  setTimeout(() => {
                    refetchQuestions()
                  }, 200)
                }, 200)
              } else {
                refetch()
              }
            })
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
      isDisabled={isLoading || isFetching || isSubmitting}
      isLoading={
        isLoading || isFetching || isFetchingFollowQuestion || isFetchingUnfollowQuestion
      }
      items={menuItems}
      style={{ width: 120 }}
    />
  )
}

export default ContextMenu
