import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { Button, Grid } from 'semantic-ui-react'

import { Direction } from 'client/utils'
import { useAppContext, useQuestionContext, useModalDialogContext } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import styles from './navigation.module.scss'
import { READ_QUESTIONS_MAX } from 'atw-shared/utils'

type Props = {
  questionsData?: TQuestionsData
}

const Navigation = ({ questionsData }: Props) => {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  const { browseQuestionsPageState } = useAppContext()
  const { pageNo } = browseQuestionsPageState

  const {
    activeQuestionId,
    activeQuestionNo,
    toggleQuestionModal,
    setActiveQuestionId,
    setActiveQuestionNo,
  } = useModalDialogContext()

  const { isInReanswerMode, isMakingRequest } = useQuestionContext()

  if (!questionsData || questionsData.count <= 1) return null

  const onNavigate = (direction: Direction) => {
    if (isInReanswerMode || isMakingRequest) return

    document.getElementById('submit-form-reset-btn')?.click()

    const currentIndex = questionsData.data.findIndex(q => q._id === activeQuestionId)
    let newIndex: number, newNo: number

    if (direction === Direction.Prev) {
      if (currentIndex > 0) {
        newIndex = currentIndex - 1
        newNo = activeQuestionNo - 1
      } else {
        newIndex = questionsData.data.length - 1
        newNo = activeQuestionNo + questionsData.data.length - 1
      }
    } else {
      if (currentIndex < questionsData.data.length - 1) {
        newIndex = currentIndex + 1
        newNo = activeQuestionNo + 1
      } else {
        newIndex = 0
        newNo = activeQuestionNo - questionsData.data.length + 1
      }
    }

    toggleQuestionModal(true)
    setActiveQuestionId(questionsData.data[newIndex]._id.toString())
    setActiveQuestionNo(newNo)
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
    current = questionsData.data.findIndex(q => q._id === activeQuestionId) + 1
    total = questionsData.data.length
  } else if (pathname === '/browse') {
    current =
      questionsData.data.findIndex(q => q._id === activeQuestionId) +
      1 +
      (pageNo - 1) * READ_QUESTIONS_MAX

    total = questionsData.count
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
