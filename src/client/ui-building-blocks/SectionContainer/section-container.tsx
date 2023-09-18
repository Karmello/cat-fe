import { ReactNode, useState } from 'react'

import {
  Segment,
  Divider,
  Header,
  Icon,
  SemanticICONS,
  SemanticCOLORS,
} from 'client/semantic-imports'

import { ContextMenu } from 'client/ui-building-blocks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './section-container.module.scss'

type Props = {
  iconName: SemanticICONS
  title: string
  defaultExpanded?: boolean
  minHeight?: string
  noTopSpacing?: boolean
  noBottomSpacing?: boolean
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

const SectionContainer = ({
  iconName,
  title,
  defaultExpanded,
  minHeight,
  noTopSpacing,
  noBottomSpacing,
  contextMenuItems,
  children,
}: Props) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded)

  const expandable = defaultExpanded !== undefined

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <Segment
      data-testid="section-container"
      raised
      className={styles.container}
      style={{ minHeight: minHeight || 'initial !important' }}
    >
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
            data-testid="expand-toggle"
            style={{ cursor: expandable ? 'pointer' : undefined }}
            onClick={expandable ? toggleExpansion : undefined}
          >
            <Header as="h4" className={globalStyles.text}>
              <span>{title}</span>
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
        data-testid="section-container-content"
        style={
          expandable && !isExpanded
            ? { visibility: 'hidden', height: '0px' }
            : { visibility: 'visible', height: 'initial' }
        }
      >
        <Segment className={styles.contentSection} attached="bottom" padded>
          {!noTopSpacing && <Divider hidden />}
          {children}
          {!noBottomSpacing && <Divider hidden />}
        </Segment>
      </div>
    </Segment>
  )
}

export default SectionContainer
