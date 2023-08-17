import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { Button, Grid } from 'semantic-ui-react'

import { Direction, ModalName, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'
import { useAppContext, useQuestionContext } from 'client/hooks'

import styles from './navigation.module.scss'
import { READ_QUESTIONS_MAX } from 'atw-shared/utils'

const Navigation = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { pathname } = useLocation()

  const { browseQuestionsPageState } = useAppContext()
  const { pageNo } = browseQuestionsPageState

  const { questionId, questionNo } = useSelector(
    (state: State) => state.modal.QUESTION_MODAL
  )

  const { currentQuestions, isInReanswerMode, isMakingRequest } = useQuestionContext()

  if (!currentQuestions || currentQuestions.count <= 1) return null

  const onNavigate = (direction: Direction) => {
    if (isInReanswerMode || isMakingRequest) return

    document.getElementById('submit-form-reset-btn')?.click()

    const currentIndex = currentQuestions.data.findIndex(q => q._id === questionId)
    let newIndex: number, newNo: number

    if (direction === Direction.Prev) {
      if (currentIndex > 0) {
        newIndex = currentIndex - 1
        newNo = questionNo - 1
      } else {
        newIndex = currentQuestions.data.length - 1
        newNo = questionNo + currentQuestions.data.length - 1
      }
    } else {
      if (currentIndex < currentQuestions.data.length - 1) {
        newIndex = currentIndex + 1
        newNo = questionNo + 1
      } else {
        newIndex = 0
        newNo = questionNo - currentQuestions.data.length + 1
      }
    }

    dispatch(
      toggleModal(
        ModalName.QuestionModal,
        true,
        currentQuestions.data[newIndex]._id.toString(),
        newNo
      )
    )
  }

  const onNavPrevClick = () => {
    onNavigate(Direction.Prev)
  }

  const onNavNextClick = () => {
    onNavigate(Direction.Next)
  }

  let current
  let total

  if (pathname === '/home') {
    current = currentQuestions.data.findIndex(q => q._id === questionId) + 1
    total = currentQuestions.data.length
  } else if (pathname === '/browse') {
    current =
      currentQuestions.data.findIndex(q => q._id === questionId) +
      1 +
      (pageNo - 1) * READ_QUESTIONS_MAX

    total = currentQuestions.count
  }

  const totalPages = Math.ceil(total / READ_QUESTIONS_MAX)

  return (
    <Grid.Column verticalAlign="middle">
      <Button.Group size="small">
        <Button
          className={styles.navBtn}
          id="question-nav-prev"
          icon="left chevron"
          onClick={onNavPrevClick}
        />
        <Button className={styles.navBtn}>
          {totalPages > 1
            ? t('question.nav.info_page', { pageNo, current, total })
            : t('question.nav.info', { current, total })}
        </Button>
        <Button
          className={styles.navBtn}
          id="question-nav-next"
          icon="right chevron"
          onClick={onNavNextClick}
        />
      </Button.Group>
    </Grid.Column>
  )
}

export default Navigation
