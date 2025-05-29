import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import {
  Divider,
  Image,
  Section,
  Paragraph,
  Button,
  IconName,
  ButtonProps,
} from '@karmello/ui-bb'

import { getAssetUrl } from 'client/services'
import { usePage } from 'client/hooks'

type Section = {
  icon: IconName
  header: string
  content: {
    text: string
    button: ButtonProps
  }[]
}

const AboutPage = () => {
  const { t } = useTranslation('cat')

  const { navigateTo } = usePage()

  const onButtonClick = (button: ButtonProps) => () => {
    if (button.link) {
      if (button.link.target) {
        window.open(button.link.href, button.link.target)
      } else {
        navigateTo({ path: button.link.href })
      }
    }
  }

  return (
    <div data-testid="about-page" style={{ maxWidth: '550px', margin: '0 auto' }}>
      <Image
        src={getAssetUrl('cat-bot-small.jpg')}
        width="250px"
        height="250px"
        alt="logo"
        style={{ borderRadius: '50%', margin: '0 auto' }}
      />
      <Divider hidden />
      {(t('aboutPage.sections', { returnObjects: true }) as Section[]).map(
        (section: Section, i: number) => {
          return (
            <Section
              key={i}
              title={section.header}
              iconName={section.icon}
              scrollIntoView
            >
              {section.content.map(({ text, button }, i) => (
                <>
                  {text ? (
                    <>
                      <Paragraph key={i} size="s">
                        {text}
                      </Paragraph>
                      <Divider hidden micro size="xl" />
                    </>
                  ) : null}
                  {button ? (
                    <>
                      <Button
                        color={button.color}
                        size="s"
                        onClick={onButtonClick(button)}
                      >
                        {button.children}
                      </Button>
                      {i < section.content.length - 1 ? (
                        <Divider hidden size="xs" />
                      ) : null}
                    </>
                  ) : null}
                </>
              ))}
            </Section>
          )
        }
      )}
      <Divider hidden />
      <Paragraph size="s" style={{ textAlign: 'center' }}>
        {t('aboutPage.copyright')}
      </Paragraph>
      <Divider hidden />
    </div>
  )
}

export default memo(AboutPage)
