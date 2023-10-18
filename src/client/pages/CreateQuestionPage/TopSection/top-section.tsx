import { useTranslation } from 'react-i18next'

import { Message } from 'client/semantic-imports'
import { AppImage } from 'client/ui-building-blocks'
import { getAssetUrl, getLocalLastUserConfig } from 'client/services'
import { DEFAULT_THEME } from 'client/utils'

import globalStyles from 'client/styles/globals.module.scss'
import styles from './top-section.module.scss'

const TopSection = () => {
  const { t } = useTranslation()

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <div className={styles.topSection}>
      <div>
        <AppImage
          src={getAssetUrl(`survey-create-${currentTheme}.png`)}
          width="87px"
          height="95px"
          alt="Create new query"
        />
      </div>
      <div>
        <Message
          content={t('createQuestionPage.message')}
          className={globalStyles.message}
        />
      </div>
    </div>
  )
}

export default TopSection
