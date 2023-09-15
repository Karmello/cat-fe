import { Icon, Header } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'

import { IQuestion } from 'atw-shared/utils'
import { DEFAULT_THEME } from 'client/utils'
import { getLocalLastUserConfig } from 'client/services'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './num-of-answers-info.module.scss'

import iconImgLight from 'src/client/assets/survey-submit-light.png'
import iconImgDark from 'src/client/assets/survey-submit-dark.png'

const iconImg = {
  light: iconImgLight,
  dark: iconImgDark,
}

type Props = {
  question: IQuestion
  missingAnswersNo: number
}

const NumOfAnswersInfo = ({ question, missingAnswersNo }: Props) => {
  const { t } = useTranslation()

  const { isInReanswerMode } = useAppContext()

  const {
    selectableOptions: { exact, range },
    canBeReanswered,
  } = question

  let content = exact
    ? t('common.question.selectExactly', { count: exact })
    : t('common.question.selectBetween', { min: range.min, max: range.max })

  if (!isInReanswerMode) {
    content +=
      ', ' +
      (canBeReanswered
        ? t('common.question.canBeReanswered')
        : t('common.question.cannotBeReanswered'))
  }

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <div className={styles.numOfAnswersInfoSection}>
      <div>
        <img src={iconImg[currentTheme]} />
      </div>
      <div>
        <Header as="h5" content={content} className={globalStyles.text} />
      </div>
      {missingAnswersNo <= 0 && (
        <div>
          {<Icon name="check" color="green" className={styles.numOfAnswersIcon} />}
        </div>
      )}
    </div>
  )
}

export default NumOfAnswersInfo
