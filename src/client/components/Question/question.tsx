import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Divider, Button } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { useSwipeable } from 'react-swipeable'
import { UseFormReset } from 'react-hook-form'
import { useQueryClient } from '@tanstack/react-query'
import isEmpty from 'lodash/isEmpty'
import values from 'lodash/values'

import { IQuestion, AppMsgType } from 'atw-shared/utils'
import {
  ModalName,
  QuestionSubmitFormValues,
  State,
  APP_ICONS,
  DEFAULT_THEME,
} from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { copyToClipboard } from 'client/helpers'
import { Loader } from 'client/components'

import {
  displaySnackBar,
  displaySnackBarWithLink,
  getLocalLastUserConfig,
  isAccountConfirmed,
  startQuestionSocket,
  stopQuestionSocket,
} from 'client/services'

import {
  useGetTopQuestions,
  useGetQuestions,
  useGetQuestion,
  useCreateAnswer,
  useUpdateAnswer,
  useFollowQuestion,
  useUnfollowQuestion,
} from 'client/api'

import ContextMenu from './ContextMenu/context-menu'
import Heading from './Heading/heading'
import Nav from './Nav/nav'
import SubmitForm from './SubmitForm/submit-form'
import Stats from './Stats/stats'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './question.module.scss'

import surveySubmitImgLight from 'src/client/assets/survey-submit-light.png'
import surveySubmitImgDark from 'src/client/assets/survey-submit-dark.png'
import surveyAnsweredImgLight from 'src/client/assets/survey-answered-light.png'
import surveyAnsweredImgDark from 'src/client/assets/survey-answered-dark.png'

type Props = {
  data: IQuestion
  isMakingRequest: boolean
}

const surveySubmitImg = {
  light: surveySubmitImgLight,
  dark: surveySubmitImgDark,
}

const surveyAnsweredImg = {
  light: surveyAnsweredImgLight,
  dark: surveyAnsweredImgDark,
}

const Question = ({ data, isMakingRequest }: Props) => {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const dispatch = useDispatch()
  const queryClient = useQueryClient()

  const [isInReanswerMode, setIsInReanswerMode] = useState<boolean>(false)

  const { tab, user, categories, search, pageNo } = useSelector(
    (state: State) => state.page.BROWSE_QUESTIONS_PAGE
  )

  const { accountStatus } = useSelector((state: State) => state.app)
  const { questionId } = useSelector((state: State) => state.modal.QUESTION_MODAL)
  const { newQuestion } = useSelector((state: State) => state.api)
  const { user: authUser } = useSelector((state: State) => state.api)

  useEffect(() => {
    if (!isInReanswerMode && data?.answeredStats && !isEmpty(data?.answeredStats)) {
      startQuestionSocket(queryClient, data._id.toString())
    } else {
      stopQuestionSocket()
    }
  }, [queryClient, dispatch, data?._id, data?.answeredStats, isInReanswerMode])

  const { data: questionsData } = useGetQuestions({
    params: {
      filter: tab,
      userFilter: user,
      search,
      categories,
      pageNo,
    },
  })

  const { data: topQuestionsData } = useGetTopQuestions()

  let question = data

  if (!question) {
    if (pathname === '/home') {
      question = topQuestionsData?.data.find(q => q._id === questionId)
    } else if (pathname === '/browse') {
      question = questionsData?.data.find(q => q._id === questionId)
    } else if (pathname === '/create') {
      question = newQuestion
    }
  }

  const { refetch: refetchQuestion, isFetching: isFetchingQuestion } = useGetQuestion({
    questionId: question?._id.toString(),
  })

  const { mutateAsync: createAnswer, isLoading: isCreatingAnswer } = useCreateAnswer()
  const { mutateAsync: updateAnswer, isLoading: isUpdatingAnswer } = useUpdateAnswer()

  const { mutateAsync: followQuestion, isLoading: isLoadingFollowQuestion } =
    useFollowQuestion()

  const { mutateAsync: unfollowQuestion, isLoading: isLoadingUnfollowQuestion } =
    useUnfollowQuestion()

  const onSubmit = async (
    formValues: QuestionSubmitFormValues,
    reset: UseFormReset<QuestionSubmitFormValues>
  ): Promise<unknown> => {
    if (isAccountConfirmed(accountStatus)) {
      if (!values(formValues.votes).some(selected => selected)) return

      if (!isInReanswerMode) {
        return createAnswer({ question, formValues })
          .then(() => {
            refetchQuestion().then(
              () => reset(),
              () => reset()
            )
          })
          .catch(err => {
            if (err?.msg) {
              displaySnackBar(err.msg)
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
            }
          })
      } else {
        return updateAnswer({ question, formValues })
          .then(() => {
            refetchQuestion().then(
              () => {
                reset()
                setIsInReanswerMode(false)
              },
              () => {
                reset()
                setIsInReanswerMode(false)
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
    } else {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
    }
  }

  const onCloseBtnClick = () => {
    dispatch(toggleModal(ModalName.QuestionModal, false, null))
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

  const onFollowBtnClick = () => {
    if (isFollowable) {
      if (!question.isRequestorFollowing) {
        followQuestion({ questionId: String(question?._id) })
          .then(() => {
            refetchQuestion()
          })
          .catch(err => {
            if (err?.msg) {
              displaySnackBar(err.msg)
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
            }
          })
      } else {
        unfollowQuestion({ questionId: String(question?._id) })
          .then(() => {
            refetchQuestion()
          })
          .catch(err => {
            console.log(err)
            if (err?.msg) {
              displaySnackBar(err.msg)
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
            }
          })
      }
    }
  }

  const useSwipeHandlers = pathname !== '/question'
  const displaySubmitForm =
    !question?.answeredStats || isEmpty(question?.answeredStats) || isInReanswerMode

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      document.getElementById('question-nav-next')?.click()
    },
    onSwipedRight: () => {
      document.getElementById('question-nav-prev')?.click()
    },
  })

  if (!question) return null

  const currentQuestions = pathname === '/home' ? topQuestionsData : questionsData
  const displayCloseBtn = pathname !== '/question' && pathname !== '/random'
  const displayNav = displayCloseBtn && currentQuestions?.data.length > 1
  const isFollowable = authUser && authUser._id !== question.creatorId

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <>
      <div>
        <div className={styles.topSection}>
          <div>
            <ContextMenu
              question={question}
              isInReanswerMode={isInReanswerMode}
              setIsInReanswerMode={setIsInReanswerMode}
              isDisabled={
                isMakingRequest ||
                isCreatingAnswer ||
                isUpdatingAnswer ||
                isInReanswerMode
              }
            />
          </div>
          <div>
            {displayNav && (
              <Nav
                currentQuestions={currentQuestions}
                isBlocked={isInReanswerMode || isMakingRequest}
              />
            )}
          </div>
        </div>
        <div {...(useSwipeHandlers ? swipeHandlers : {})}>
          <Heading data={question} isLoading={isMakingRequest} />
          <div className={styles.surveyImgContainer}>
            <img
              src={surveySubmitImg[currentTheme]}
              className={styles.surveySubmitImg}
              style={{
                display:
                  !isFetchingQuestion &&
                  (!question?.answeredStats ||
                    isEmpty(question?.answeredStats) ||
                    isInReanswerMode)
                    ? 'initial'
                    : 'none',
              }}
            />
            <img
              src={surveyAnsweredImg[currentTheme]}
              className={styles.surveyAnsweredImg}
              style={{
                display:
                  !isFetchingQuestion &&
                  question?.answeredStats &&
                  !isEmpty(question?.answeredStats) &&
                  question?.answeredStats.byRequestor.length > 0 &&
                  !isInReanswerMode
                    ? 'initial'
                    : 'none',
              }}
            />
          </div>
          <div
            className={styles.mainSection}
            style={{
              visibility: isMakingRequest ? 'hidden' : 'visible',
            }}
          >
            {displaySubmitForm ? (
              <SubmitForm
                question={question}
                isInReanswerMode={isInReanswerMode}
                setIsInReanswerMode={setIsInReanswerMode}
                onSubmit={onSubmit}
                isLoading={isCreatingAnswer || isUpdatingAnswer}
              />
            ) : (
              <Stats currentQuestion={question} />
            )}
            <Divider section />
            {!isInReanswerMode && (
              <div className={styles.actionBtnsContainer}>
                {isFollowable && (
                  <Button
                    className={globalStyles.secondaryBtn}
                    icon={
                      question.isRequestorFollowing
                        ? APP_ICONS.unfollow
                        : APP_ICONS.followed
                    }
                    content={
                      question.isRequestorFollowing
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
            )}
          </div>
        </div>
      </div>
      <Divider hidden />
      <Loader active={isMakingRequest} />
    </>
  )
}

export default Question
