import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import {
  AppSegment,
  IconName,
  AppParagraph,
  AppImage,
  AppDivider,
} from 'client/ui-building-blocks'

import { getAssetUrl } from 'client/services'

type Section = { icon: IconName; header: string; content: string[] }

const AboutPage = () => {
  const { t } = useTranslation()

  return (
    <div data-testid="about-page">
      <AppSegment maxWidth="medium" centered>
        <AppImage
          src={getAssetUrl('cat-bot-small.jpg')}
          width="250px"
          height="250px"
          rounded
          centered
          alt="logo"
        />
        <AppDivider size="large" />
        {(t('aboutPage.sections', { returnObjects: true }) as Section[]).map(
          (section: Section, i: number) => {
            return (
              <div key={i}>
                <AppSegment
                  headerProps={{
                    text: section.header,
                    marginBottom: 'small',
                    iconProps: {
                      name: section.icon,
                    },
                  }}
                  marginBottom="medium"
                >
                  {section.content.map((p, i) => (
                    <AppParagraph key={i} text={p} size="small" marginBottom="xsmall" />
                  ))}
                </AppSegment>
              </div>
            )
          }
        )}
      </AppSegment>
      <AppParagraph text="Can Answer That App © 2025" centered size="small" />
    </div>
  )
}

export default memo(AboutPage)
