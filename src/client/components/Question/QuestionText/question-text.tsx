import { useSelector } from 'react-redux'
import { Header } from 'semantic-ui-react'
import { isEmpty } from 'lodash'

import { DEFAULT_THEME, State } from 'client/utils'
import { getLocalLastUserConfig, isLoggedIn } from 'client/services'
import { useQuestionContext } from 'client/hooks'

import styles from './question-text.module.scss'

import surveySubmitImgLight from 'src/client/assets/survey-submit-light.png'
import surveySubmitImgDark from 'src/client/assets/survey-submit-dark.png'
import surveyAnsweredImgLight from 'src/client/assets/survey-answered-light.png'
import surveyAnsweredImgDark from 'src/client/assets/survey-answered-dark.png'
import { useGetQuestion } from 'client/api'

const surveySubmitImg = {
  light: surveySubmitImgLight,
  dark: surveySubmitImgDark,
}

const surveyAnsweredImg = {
  light: surveyAnsweredImgLight,
  dark: surveyAnsweredImgDark,
}

const QuestionText = () => {
  const { user } = useSelector((state: State) => state.api)
  const { currentQuestion, isInReanswerMode } = useQuestionContext()

  const { isFetching: isFetchingQuestion } = useGetQuestion({
    questionId: currentQuestion?._id.toString(),
  })

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME
  const isTerminated = isLoggedIn(user) && currentQuestion.terminatedAt

  return (
    <div className={styles.questionTextContainer}>
      <Header
        as="h3"
        className={styles.questionTextHeader}
        style={{ textDecoration: isTerminated ? 'line-through' : 'initial' }}
      >
        {currentQuestion.text}
      </Header>
      <div
        className={styles.surveyImgContainer}
        style={{
          display:
            !isFetchingQuestion &&
            !isInReanswerMode &&
            (!currentQuestion?.answeredStats || isEmpty(currentQuestion?.answeredStats))
              ? 'initial'
              : 'none',
        }}
      >
        <img src={surveySubmitImg[currentTheme]} className={styles.surveySubmitImg} />
      </div>
      <div
        className={styles.surveyImgContainer}
        style={{
          display:
            !isFetchingQuestion &&
            !isInReanswerMode &&
            currentQuestion?.answeredStats &&
            !isEmpty(currentQuestion?.answeredStats) &&
            currentQuestion?.answeredStats.byRequestor.length > 0
              ? 'initial'
              : 'none',
        }}
      >
        <img src={surveyAnsweredImg[currentTheme]} className={styles.surveyAnsweredImg} />
      </div>
    </div>
  )
}

export default QuestionText
