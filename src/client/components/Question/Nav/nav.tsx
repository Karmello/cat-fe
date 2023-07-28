import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Button, Grid } from 'semantic-ui-react'

import { IQuestion } from 'atw-shared/utils'
import { Direction, ModalName, State } from 'client/utils'
import { toggleModal } from 'client/store/actions'

import styles from './nav.module.scss'

type Props = {
  currentQuestions: {
    count: number
    data: IQuestion[]
  }
  isBlocked: boolean
}

const Nav = ({ currentQuestions, isBlocked }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const { questionId, questionNo } = useSelector(
    (state: State) => state.modal.QUESTION_MODAL
  )

  if (!currentQuestions || currentQuestions.count <= 1) return null

  const onNavigate = (direction: Direction) => {
    if (isBlocked) return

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

  const current = currentQuestions.data.findIndex(q => q._id === questionId) + 1
  const total = currentQuestions.data.length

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
          {t('question.nav.info', { current, total })}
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

export default Nav
