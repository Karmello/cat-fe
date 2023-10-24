import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'

import { ApiUrlPath, AppMsgType, IQuestion } from 'atw-shared/utils'
import { AppButton, AppButtonGroup } from 'client/ui-building-blocks'
import { useAppContext, usePage } from 'client/hooks'
import { displaySnackBar, displaySnackBarWithLink } from 'client/services'
import { copyToClipboard } from 'client/helpers'
import { useFollowQuestion, useUnfollowQuestion } from 'client/api'
import { TData as TGetQuestionData } from 'client/api/useGetQuestion/useGetQuestion'

type Props = {
  question: IQuestion
}

const ActionBtns = ({ question }: Props) => {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const queryClient = useQueryClient()

  const { navigateTo } = usePage()
  const { authUser } = useAppContext()

  const { mutateAsync: followQuestion, isLoading: isLoadingFollowQuestion } =
    useFollowQuestion()

  const { mutateAsync: unfollowQuestion, isLoading: isLoadingUnfollowQuestion } =
    useUnfollowQuestion()

  const onFollowBtnClick = () => {
    if (isFollowable) {
      if (!question.isRequestorFollowing) {
        followQuestion({ questionId: String(question?._id) })
          .then(() => {
            queryClient.setQueryData(
              [ApiUrlPath.GetQuestion, question?._id.toString()],
              (data: TGetQuestionData) => {
                return {
                  ...data,
                  data: [{ ...data.data[0], isRequestorFollowing: true }],
                }
              }
            )
          })
          .catch(err => {
            if (err?.msg) {
              displaySnackBar(err.msg)
              handleClose()
            }
          })
      } else {
        unfollowQuestion({ questionId: String(question?._id) })
          .then(() => {
            queryClient.setQueryData(
              [ApiUrlPath.GetQuestion, question?._id.toString()],
              (data: TGetQuestionData) => {
                return {
                  ...data,
                  data: [{ ...data.data[0], isRequestorFollowing: false }],
                }
              }
            )
          })
          .catch(err => {
            if (err?.msg) {
              displaySnackBar(err.msg)
              handleClose()
            }
          })
      }
    }
  }

  const handleClose = () => {
    navigateTo({ path: pathname, preventScroll: true })
  }

  const onShareBtnClick = () => {
    const href = window.location.origin + '/question?_id=' + question._id
    copyToClipboard(href)
    displaySnackBarWithLink(
      {
        type: AppMsgType.Info,
        text: t('question.contextMenu.msgs.linkCopied'),
      },
      {
        linkText: t('question.contextMenu.msgs.open'),
        href,
      }
    )
  }

  const displayCloseBtn = ['/home', '/browse', '/create'].includes(pathname)
  const isFollowable = authUser && authUser._id !== question?.creatorId

  return (
    <AppButtonGroup verticalOnMobile>
      {isFollowable && (
        <AppButton
          variant="secondary"
          text={
            question?.isRequestorFollowing
              ? t('question.buttons.unfollow')
              : t('question.buttons.follow')
          }
          iconName={question?.isRequestorFollowing ? 'unfollow' : 'follow'}
          loading={isLoadingFollowQuestion || isLoadingUnfollowQuestion}
          disabled={!question}
          onClick={onFollowBtnClick}
          fullWidth
          size="small"
        />
      )}
      <AppButton
        variant="secondary"
        text={t('common.buttons.share')}
        disabled={!question}
        iconName="share"
        onClick={onShareBtnClick}
        fullWidth
        size="small"
      />
      {displayCloseBtn && (
        <AppButton
          variant="secondary"
          text={t('common.buttons.close')}
          disabled={!question}
          onClick={handleClose}
          fullWidth
          size="small"
        />
      )}
    </AppButtonGroup>
  )
}

export default ActionBtns
