import { ReactNode, useState } from 'react'
import { Segment, Divider, Header, Icon } from 'semantic-ui-react'

import { PageKey, FormName } from 'client/utils'
import { PAGE_SECTIONS_CONFIG } from './constants'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './section-container.module.scss'

type Props = {
  name: PageKey | FormName
  noTopSpacing?: boolean
  children: ReactNode
}

const SectionContainer = ({ name, noTopSpacing, children }: Props) => {
  const { iconName, header } = PAGE_SECTIONS_CONFIG[name]
  const expandable = PAGE_SECTIONS_CONFIG[name].expanded !== undefined
  const [isExpanded, setIsExpanded] = useState<boolean>(
    PAGE_SECTIONS_CONFIG[name].expanded
  )

  const toggleExpansion = () => {
    PAGE_SECTIONS_CONFIG[name].expanded = !isExpanded
    setIsExpanded(!isExpanded)
  }

  return (
    <Segment raised className={styles.container}>
      <Segment
        className={styles.headerSection}
        style={{
          borderRadius: expandable && !isExpanded ? '4px' : undefined,
        }}
        attached="top"
      >
        <Header as="h4">
          <div className={styles.headerSectionContent}>
            <div>
              <span>
                <Icon name={iconName} className={globalStyles.icon} />
              </span>
              <span
                style={{ cursor: expandable ? 'pointer' : undefined }}
                onClick={expandable ? toggleExpansion : undefined}
              >
                <span className={styles.headerText}>{header}</span>
                {expandable && (
                  <span>
                    <Icon
                      className={styles.expandIcon}
                      name={isExpanded ? 'angle up' : 'angle down'}
                    />
                  </span>
                )}
              </span>
            </div>
          </div>
        </Header>
      </Segment>
      <div
        style={
          expandable && !isExpanded
            ? { visibility: 'hidden', height: '0px' }
            : { visibility: 'visible', height: 'initial' }
        }
      >
        <Segment className={styles.contentSection} attached="bottom">
          {!noTopSpacing && <Divider hidden />}
          {children}
          <Divider hidden />
        </Segment>
      </div>
    </Segment>
  )
}

export default SectionContainer
