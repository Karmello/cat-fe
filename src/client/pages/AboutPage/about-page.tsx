import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import {
  AppSegment,
  IconName,
  AppParagraph,
  AppImage,
  AppDivider,
  AppButton,
} from 'client/ui-building-blocks'

import { getAssetUrl } from 'client/services'
import { usePage } from 'client/hooks'

type Section = {
  icon: IconName
  header: string
  content: {
    text: string
    button: { label: string; href: string }
  }[]
}

const AboutPage = () => {
  const { t } = useTranslation()

  const { navigateTo } = usePage()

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
                  {section.content.map(({ text, button }, i) => (
                    <>
                      <AppParagraph
                        key={i}
                        text={text}
                        size="small"
                        marginBottom="xsmall"
                      />
                      {button ? (
                        <>
                          <AppButton
                            text={button.label}
                            onClick={() => {
                              navigateTo({ path: button.href })
                            }}
                          />
                          <AppDivider size="small" />
                        </>
                      ) : null}
                    </>
                  ))}
                </AppSegment>
              </div>
            )
          }
        )}
      </AppSegment>
      <AppParagraph text="Can Answer That ? © 2025" centered size="small" />
    </div>
  )
}

export default memo(AboutPage)
