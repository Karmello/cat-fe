import { ReactNode, useState } from 'react'
import {
  Segment,
  Divider,
  Header,
  Icon,
  SemanticICONS,
  SemanticCOLORS,
} from 'semantic-ui-react'

import { PageKey, FormName } from 'client/utils'
import { ContextMenu } from 'client/components'
import { PAGE_SECTIONS_CONFIG } from './constants'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './section-container.module.scss'

type Props = {
  name: PageKey | FormName
  noTopSpacing?: boolean
  contextMenuItems?: {
    label: string
    icon?: {
      name: SemanticICONS
      color: SemanticCOLORS
    }
    onClick: () => void
    hide?: boolean
  }[]
  children: ReactNode
}

const SectionContainer = ({ name, noTopSpacing, contextMenuItems, children }: Props) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(
    PAGE_SECTIONS_CONFIG[name].expanded
  )

  const { iconName, header } = PAGE_SECTIONS_CONFIG[name]
  const expandable = PAGE_SECTIONS_CONFIG[name].expanded !== undefined

  const toggleExpansion = () => {
    PAGE_SECTIONS_CONFIG[name].expanded = !isExpanded
    setIsExpanded(!isExpanded)
  }

  return (
    <Segment raised className={styles.container}>
      <Segment
        className={
          !expandable || isExpanded ? styles.headerSectionExpanded : styles.headerSection
        }
        attached="top"
      >
        <div className={styles.headerSectionContent}>
          <span>
            <Icon name={iconName} className={globalStyles.icon} />
          </span>
          <span
            style={{ cursor: expandable ? 'pointer' : undefined }}
            onClick={expandable ? toggleExpansion : undefined}
          >
            <Header as="h4" className={globalStyles.text}>
              <span>{header}</span>
              {expandable && (
                <span>
                  <Icon
                    className={styles.expandIcon}
                    name={isExpanded ? 'angle up' : 'angle down'}
                  />
                </span>
              )}
            </Header>
          </span>
          <span>
            {contextMenuItems && (
              <ContextMenu items={contextMenuItems} pointing="top right" />
            )}
          </span>
        </div>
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
