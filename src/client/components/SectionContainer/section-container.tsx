import { ReactNode, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Divider, Header, Icon } from 'semantic-ui-react'

import { PageKey, FormName } from 'client/utils'

import { getPageSectionsConfig } from './helpers'

type Props = {
  name: PageKey | FormName
  noTopSpacing?: boolean
  children: ReactNode
}

const height = '50px'

const SectionContainer = ({ name, noTopSpacing, children }: Props) => {
  const { t } = useTranslation()
  const dict = t(undefined, { returnObjects: true })
  const pageSectionsConfig = getPageSectionsConfig(dict)

  const { iconName, header } = pageSectionsConfig[name]
  const expandable = pageSectionsConfig[name].expanded !== undefined
  const [isExpanded, setIsExpanded] = useState<boolean>(pageSectionsConfig[name].expanded)

  const toggleExpansion = () => {
    pageSectionsConfig[name].expanded = !isExpanded
    setIsExpanded(!isExpanded)
  }

  return (
    <>
      <Segment
        tertiary
        style={{
          height,
          padding: '0 20px 0 20px',
          borderRadius: expandable && !isExpanded ? '4px' : undefined,
        }}
        attached="top"
      >
        <Header as="h4">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              height,
              position: 'relative',
              top: '2px',
            }}
          >
            <div style={{ flex: 1 }}>
              <span>
                <Icon name={iconName} color="blue" />
              </span>
              <span
                style={{ cursor: expandable ? 'pointer' : undefined }}
                onClick={expandable ? toggleExpansion : undefined}
              >
                <span>{header}</span>
                {expandable && (
                  <span>
                    <Icon
                      name={isExpanded ? 'angle up' : 'angle down'}
                      color="blue"
                      style={{ width: '2px', marginLeft: '7px' }}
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
        <Segment attached="bottom" style={{ position: 'relative', top: '-1px' }}>
          {!noTopSpacing && <Divider hidden />}
          {children}
          <Divider hidden />
        </Segment>
      </div>
    </>
  )
}

export default SectionContainer
