import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Header, Divider } from 'semantic-ui-react'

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
  const [displaySurveyImg, setDisplaySurveyImg] = useState<boolean>(false)
  const { user } = useSelector((state: State) => state.api)
  const { currentQuestion } = useQuestionContext()

  const { isLoading: isLoadingQuestion } = useGetQuestion({
    questionId: currentQuestion?._id.toString(),
  })

  useEffect(() => {
    if (!user) {
      setDisplaySurveyImg(true)
    } else if (isLoadingQuestion) {
      setDisplaySurveyImg(false)
    } else {
      setDisplaySurveyImg(true)
    }
  }, [user, isLoadingQuestion, currentQuestion?._id])

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME
  const displayAsTerminated = isLoggedIn(user) && currentQuestion.terminatedAt
  const isSubmitted = !!currentQuestion?.answeredStats?.byRequestor?.length

  return (
    <div className={styles.titleBox}>
      <div className={styles.top}>
        <div>
          <Header
            as="h3"
            className={globalStyles.text}
            style={{ textDecoration: displayAsTerminated ? 'line-through' : 'initial' }}
          >
            {currentQuestion.text}
          </Header>
        </div>
        <div className={styles.imgContainer}>
          {displaySurveyImg ? (
            <>
              <img
                style={{
                  display: !isSubmitted && !displayAsTerminated ? 'block' : 'none',
                }}
                className={styles.surveySubmitImg}
                src={surveySubmitImg[currentTheme]}
              />
              <img
                style={{ display: isSubmitted ? 'block' : 'none' }}
                className={styles.surveyAnsweredImg}
                src={surveyAnsweredImg[currentTheme]}
              />
            </>
          ) : null}
        </div>
      </div>
      {user ? (
        <>
          <Divider />
          <Details />
        </>
      ) : null}
    </div>
  )
}

export default TitleBox
