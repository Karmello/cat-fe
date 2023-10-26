import { useTranslation } from 'react-i18next'

import { AppHeader, AppImage, AppMessageBox } from 'client/ui-building-blocks'
import { IQuestion } from 'atw-shared/utils'
import { DEFAULT_THEME } from 'client/utils'
import { getAssetUrl, getLocalLastUserConfig } from 'client/services'
import { useAppContext } from 'client/hooks'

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
    <AppMessageBox
      size="S2"
      headerNode={
        <AppHeader
          text={content}
          decoration="underlined"
          iconName={missingAnswersNo <= 0 ? 'checked' : undefined}
          iconColor="green"
        />
      }
      imgNode={
        <AppImage src={getAssetUrl(`survey-submit-${currentTheme}.png`)} height="50px" />
      }
    />
  )
}

export default NumOfAnswersInfo
