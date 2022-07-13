import React, { ReactNode, useState } from 'react'
import { Segment, Divider, Header, Icon, Label } from 'semantic-ui-react'

import { PageKey, FormName, MY_PAGE_SECTION_CONFIG } from 'utils/index'
import { useStoreData } from 'client/hooks'

type TProps = {
  name: PageKey | FormName
  noTopSpacing?: boolean
  onRemoveUsername?: () => void
  children: ReactNode
}

const height = '50px'

const MySection = (props: TProps) => {
  //
  const {
    form: {
      [FormName.BrowseQuestionsForm]: { userFilter },
    },
  } = useStoreData()

  const { name, noTopSpacing, onRemoveUsername, children } = props
  const { iconName, header } = MY_PAGE_SECTION_CONFIG[name]

  const showUserFilter = userFilter && name === PageKey.BrowseQuestionsPage
  const expandable = MY_PAGE_SECTION_CONFIG[name].expanded !== undefined

  const [isExpanded, setIsExpanded] = useState<boolean>(MY_PAGE_SECTION_CONFIG[name].expanded)

  const toggleExpansion = () => {
    MY_PAGE_SECTION_CONFIG[name].expanded = !isExpanded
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
            {showUserFilter && (
              <div>
                <Label size="large">
                  {userFilter.username}
                  <Icon name="delete" onClick={onRemoveUsername} />
                </Label>
              </div>
            )}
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

export default MySection
