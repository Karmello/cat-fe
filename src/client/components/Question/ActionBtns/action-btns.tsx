import { Button } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'

import { ApiUrlPath, AppMsgType } from 'atw-shared/utils'
import { APP_ICONS, ModalName, State } from 'client/utils'
import { useQuestionContext } from 'client/hooks'
import { displaySnackBar, displaySnackBarWithLink } from 'client/services'
import { toggleModal } from 'client/store/actions'
import { copyToClipboard } from 'client/helpers'
import { useFollowQuestion, useUnfollowQuestion } from 'client/api'
import { TData as TGetQuestionData } from 'client/api/useGetQuestion/useGetQuestion'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './action-btns.module.scss'

const ActionBtns = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { pathname } = useLocation()
  const queryClient = useQueryClient()

  const { currentQuestion, isInReanswerMode } = useQuestionContext()

  const { user: authUser } = useSelector((state: State) => state.api)

  const { mutateAsync: followQuestion, isLoading: isLoadingFollowQuestion } =
    useFollowQuestion()

  const { mutateAsync: unfollowQuestion, isLoading: isLoadingUnfollowQuestion } =
    useUnfollowQuestion()

  if (isInReanswerMode) return null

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
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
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
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
            }
          })
      }
    }
  }

  const onCloseBtnClick = () => {
    dispatch(toggleModal(ModalName.QuestionModal, false, null))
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
        />
      )}
      <Button
        className={globalStyles.secondaryBtn}
        icon={APP_ICONS.share}
        content={t('common.buttons.share')}
        onClick={onShareBtnClick}
      />
      {displayCloseBtn && (
        <Button
          className={globalStyles.secondaryBtn}
          icon={APP_ICONS.close}
          content={t('common.buttons.close')}
          onClick={onCloseBtnClick}
        />
      )}
    </div>
  )
}

export default ActionBtns
