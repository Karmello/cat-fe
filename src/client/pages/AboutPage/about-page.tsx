import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import {
  AppMessageBox,
  AppHeader,
  IconName,
  AppDivider,
  AppSegment,
} from 'client/ui-building-blocks'

type Section = { icon: IconName; header: string; content: string[] }

const AboutPage = () => {
  const { t } = useTranslation()

  return (
    <div data-testid="about-page">
      <AppSegment size="large" centered>
        {(t('aboutPage.sections', { returnObjects: true }) as Section[]).map(
          (section: Section, i: number) => {
            return (
              <div key={i}>
                <AppMessageBox
                  headerNode={<AppHeader iconName={section.icon} text={section.header} />}
                  paragraphs={section.content}
                  size="small"
                />
                <AppDivider />
              </div>
            )
          }
        )}
      </AppSegment>
    </div>
  )
}

export default memo(AboutPage)
