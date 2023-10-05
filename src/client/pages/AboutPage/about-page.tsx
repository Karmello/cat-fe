import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import {
  Segment,
  Message,
  Header,
  Divider,
  Icon,
  SemanticICONS,
} from 'client/semantic-imports'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './about-page.module.scss'

type Section = { icon: SemanticICONS; header: string; content: string[] }

const AboutPage = () => {
  const { t } = useTranslation()

  return (
    <div className={styles.aboutPage} data-testid="about-page">
      {(t('aboutPage.sections', { returnObjects: true }) as Section[]).map(
        (section: Section, i: number) => {
          const icon = section.icon && (
            <Icon name={section.icon} className={globalStyles.icon} />
          )

          const header = (
            <Header
              className={styles.header}
              icon={icon}
              as="h4"
              content={section.header}
            />
          )

          const content = section.content ? (
            <div className={styles.content}>
              {section.content.map((paragraph: string, i: number) => (
                <p key={i} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          ) : null

          return (
            <div key={i}>
              <Segment className={styles.messageContainer}>
                <Message
                  header={header}
                  content={content}
                  className={globalStyles.message}
                />
              </Segment>
              <Divider hidden />
            </div>
          )
        }
      )}
    </div>
  )
}

export default memo(AboutPage)
