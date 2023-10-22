import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { AppMessageBox, AppHeader, IconName, AppDivider } from 'client/ui-building-blocks'

import styles from './about-page.module.scss'

type Section = { icon: IconName; header: string; content: string[] }

const AboutPage = () => {
  const { t } = useTranslation()

  return (
    <div className={styles.aboutPage} data-testid="about-page">
      {(t('aboutPage.sections', { returnObjects: true }) as Section[]).map(
        (section: Section, i: number) => {
          return (
            <div key={i}>
              <AppMessageBox
                headerNode={<AppHeader iconName={section.icon} text={section.header} />}
                paragraphs={section.content}
              />
              <AppDivider />
            </div>
          )
        }
      )}
    </div>
  )
}

export default memo(AboutPage)
