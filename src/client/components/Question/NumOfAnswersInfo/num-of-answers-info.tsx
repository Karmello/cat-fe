import { useTranslation } from 'react-i18next'

import { Icon } from 'client/semantic-imports'
import { AppHeader, AppImage, AppParagraph } from 'client/ui-building-blocks'
import { IQuestion } from 'atw-shared/utils'
import { DEFAULT_THEME } from 'client/utils'
import { getAssetUrl, getLocalLastUserConfig } from 'client/services'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './num-of-answers-info.module.scss'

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
        <AppImage src={getAssetUrl(`survey-submit-${currentTheme}.png`)} />
      </div>
      <div>
        <AppHeader
          text={content}
          size="small"
          decoration="underlined"
          iconName={missingAnswersNo <= 0 ? 'checked' : undefined}
          iconColor="green"
        />
      </div>
    </div>
  )
}

export default NumOfAnswersInfo
