import { Button } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'

import { ApiUrlPath, AppMsgType } from 'atw-shared/utils'
import { APP_ICONS } from 'client/utils'
import { useAppContext, useQuestionContext, useModalDialogContext } from 'client/hooks'
import { displaySnackBar, displaySnackBarWithLink } from 'client/services'
import { copyToClipboard } from 'client/helpers'
import { useFollowQuestion, useUnfollowQuestion } from 'client/api'
import { TData as TGetQuestionData } from 'client/api/useGetQuestion/useGetQuestion'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './action-btns.module.scss'

const ActionBtns = () => {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const queryClient = useQueryClient()

  const { authUser } = useAppContext()
  const { currentQuestion, isInReanswerMode, setCurrentQuestion, isMakingRequest } =
    useQuestionContext()

  const { toggleQuestionModal, setActiveQuestionId, setActiveQuestionNo } =
    useModalDialogContext()

  const { mutateAsync: followQuestion, isLoading: isLoadingFollowQuestion } =
    useFollowQuestion()

  const { mutateAsync: unfollowQuestion, isLoading: isLoadingUnfollowQuestion } =
    useUnfollowQuestion()

  const onFollowBtnClick = () => {
    if (isFollowable) {
      if (!currentQuestion.isRequestorFollowing) {
        followQuestion({ questionId: String(currentQuestion?._id) })
          .then(() => {
            queryClient.setQueryData(
              [ApiUrlPath.GetQuestion, currentQuestion?._id.toString()],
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
        unfollowQuestion({ questionId: String(currentQuestion?._id) })
          .then(() => {
            queryClient.setQueryData(
              [ApiUrlPath.GetQuestion, currentQuestion?._id.toString()],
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
    toggleQuestionModal(false)
    setActiveQuestionId(null)
    setActiveQuestionNo(undefined)
    setCurrentQuestion(null)
    setCurrentQuestion(null)
  }

  const onShareBtnClick = () => {
    const href = window.location.origin + '/question?_id=' + currentQuestion._id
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
  const isFollowable = authUser && authUser._id !== currentQuestion.creatorId

  if (isInReanswerMode) {
    return null
  }

  return (
    <div className={styles.actionBtns}>
      {isFollowable && (
        <Button
          className={globalStyles.secondaryBtn}
          icon={
            currentQuestion.isRequestorFollowing ? APP_ICONS.unfollow : APP_ICONS.followed
          }
          content={
            currentQuestion.isRequestorFollowing
              ? t('question.buttons.unfollow')
              : t('question.buttons.follow')
          }
          onClick={onFollowBtnClick}
          loading={isLoadingFollowQuestion || isLoadingUnfollowQuestion}
          disabled={isMakingRequest}
        />
      )}
      <Button
        className={globalStyles.secondaryBtn}
        icon={APP_ICONS.share}
        content={t('common.buttons.share')}
        onClick={onShareBtnClick}
        disabled={isMakingRequest}
      />
      {displayCloseBtn && (
        <Button
          className={globalStyles.secondaryBtn}
          content={t('common.buttons.close')}
          onClick={handleClose}
          disabled={isMakingRequest}
        />
      )}
    </div>
  )
}

export default ActionBtns
