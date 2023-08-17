import { Icon, Header } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { useQuestionContext } from 'client/hooks'
import { getLocalLastUserConfig } from 'client/services'
import { DEFAULT_THEME } from 'client/utils'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './num-of-answers-info.module.scss'

import iconImgLight from 'src/client/assets/survey-submit-light.png'
import iconImgDark from 'src/client/assets/survey-submit-dark.png'

const iconImg = {
  light: iconImgLight,
  dark: iconImgDark,
}

type Props = {
  missingAnswersNo: number
}

const NumOfAnswersInfo = ({ missingAnswersNo }: Props) => {
  const { t } = useTranslation()
  const { currentQuestion } = useQuestionContext()

  const {
    selectableOptions: { exact, range },
  } = currentQuestion

  const content = exact
    ? t('common.question.selectExactly', { count: exact })
    : t('common.question.selectBetween', { min: range.min, max: range.max })

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <div className={styles.numOfAnswersInfoSection}>
      <div>
        <img src={iconImg[currentTheme]} />
      </div>
      <div>
        <Header as="h5" content={content} className={globalStyles.text} />
      </div>
      <div>
        {missingAnswersNo <= 0 && (
          <Icon name="check" color="green" className={styles.numOfAnswersIcon} />
        )}
      </div>
    </div>
  )
}

export default NumOfAnswersInfo
