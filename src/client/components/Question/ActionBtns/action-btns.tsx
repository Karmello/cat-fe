import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'

import { ApiUrlPath, AppMsgType, IQuestion } from 'atw-shared/utils'
import { APP_ICONS } from 'client/utils'
import { useAppContext, usePage } from 'client/hooks'
import { displaySnackBar, displaySnackBarWithLink } from 'client/services'
import { copyToClipboard } from 'client/helpers'
import { useFollowQuestion, useUnfollowQuestion } from 'client/api'
import { Button } from 'client/semantic-imports'
import { TData as TGetQuestionData } from 'client/api/useGetQuestion/useGetQuestion'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './action-btns.module.scss'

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
    <div className={styles.actionBtns}>
      {isFollowable && (
        <Button
          className={globalStyles.tertiaryBtn}
          icon={question?.isRequestorFollowing ? APP_ICONS.unfollow : APP_ICONS.followed}
          content={
            question?.isRequestorFollowing
              ? t('question.buttons.unfollow')
              : t('question.buttons.follow')
          }
          onClick={onFollowBtnClick}
          loading={isLoadingFollowQuestion || isLoadingUnfollowQuestion}
          disabled={!question}
        />
      )}
      <Button
        className={globalStyles.tertiaryBtn}
        icon={APP_ICONS.share}
        content={t('common.buttons.share')}
        onClick={onShareBtnClick}
        disabled={!question}
      />
      {displayCloseBtn && (
        <Button
          className={globalStyles.tertiaryBtn}
          content={t('common.buttons.close')}
          onClick={handleClose}
          disabled={!question}
        />
      )}
    </div>
  )
}

export default ActionBtns
