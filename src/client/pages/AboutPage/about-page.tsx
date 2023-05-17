import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { Message, Header, Divider, Icon, SemanticICONS } from 'semantic-ui-react'

type Section = { icon: SemanticICONS; header: string; content: string[] }

const headerStyle = { marginTop: '10px', marginBottom: '20px' }
const contentStyle = { marginLeft: '10px', marginRight: '10px' }
const paragraphStyle = { marginBottom: '10px' }

const AboutPage = () => {
  const { t } = useTranslation()

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      {(t('aboutPage.sections', { returnObjects: true }) as Section[]).map(
        (section: Section, i: number) => {
          const icon = section.icon && <Icon name={section.icon} color="brown" />

          const header = (
            <Header style={headerStyle} icon={icon} as="h4" content={section.header} />
          )

          const content = section.content ? (
            <div style={contentStyle}>
              {section.content.map((paragraph: string, i: number) => (
                <div key={i} style={paragraphStyle}>
                  {paragraph}
                </div>
              ))}
            </div>
          ) : null

          return (
            <div key={i}>
              <Message success header={header} content={content} />
              <Divider hidden />
            </div>
          )
        }
      )}
    </div>
  )
}

export default memo(AboutPage)
