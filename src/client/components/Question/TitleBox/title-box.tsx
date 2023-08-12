import { useSelector } from 'react-redux'
import { Header } from 'semantic-ui-react'

import { DEFAULT_THEME, State } from 'client/utils'
import { getLocalLastUserConfig, isLoggedIn } from 'client/services'
import { useQuestionContext } from 'client/hooks'

import Details from '../Details/details'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './title-box.module.scss'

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

const TitleBox = () => {
  const { user } = useSelector((state: State) => state.api)
  const { currentQuestion } = useQuestionContext()

  const { isLoading: isLoadingQuestion } = useGetQuestion({
    questionId: currentQuestion?._id.toString(),
  })

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME
  const isTerminated = isLoggedIn(user) && currentQuestion.terminatedAt
  const isSubmitted = currentQuestion?.answeredStats?.byRequestor?.length > 0

  return (
    <div className={styles.titleBox}>
      <div>
        <div>
          <Header
            as="h3"
            className={globalStyles.text}
            style={{ textDecoration: isTerminated ? 'line-through' : 'initial' }}
          >
            {currentQuestion.text}
          </Header>
        </div>
        <div>
          <img
            className={styles.surveySubmitImg}
            src={surveySubmitImg[currentTheme]}
            style={{
              display:
                !isLoadingQuestion && !currentQuestion.terminatedAt && !isSubmitted
                  ? 'initial'
                  : 'none',
            }}
          />
          <img
            className={styles.surveyAnsweredImg}
            src={surveyAnsweredImg[currentTheme]}
            style={{
              display: !isLoadingQuestion && isSubmitted ? 'initial' : 'none',
            }}
          />
        </div>
      </div>
      <div>
        <Details />
      </div>
    </div>
  )
}

export default TitleBox
