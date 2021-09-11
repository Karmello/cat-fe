import React, { ReactChild, useState } from 'react'
import { connect } from 'react-redux'
import { Segment, Divider, Header, Icon, Label } from 'semantic-ui-react'

import { MediumContainer } from 'client/components/index'

import { TStore, PageKey, FormName, MY_PAGE_SECTION_CONFIG } from 'utils/index'

type TProps = {
  name: PageKey | FormName
  noTopSpacing?: boolean
  onRemoveUsername?: () => void
  children: ReactChild | ReactChild[]
  userFilter: {
    username: string
  }
}

const height = '50px'

const MyPageSection = (props: TProps) => {
  //
  const { name, onRemoveUsername, userFilter } = props
  const { iconName, header } = MY_PAGE_SECTION_CONFIG[name]

  const showUserFilter = userFilter && name === PageKey.BrowseQuestionsPage
  const expandable = MY_PAGE_SECTION_CONFIG[name].expanded !== undefined

  const [isExpanded, setIsExpanded] = useState<boolean>(MY_PAGE_SECTION_CONFIG[name].expanded)

  const toggleExpansion = () => {
    MY_PAGE_SECTION_CONFIG[name].expanded = !isExpanded
    setIsExpanded(!isExpanded)
  }

  return (
    <MediumContainer>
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
          {!props.noTopSpacing && <Divider hidden />}
          {props.children}
          <Divider hidden />
        </Segment>
      </div>
    </MediumContainer>
  )
}

export default connect((store: TStore) => ({
  userFilter: store.form[FormName.BrowseQuestionsForm].userFilter,
}))(MyPageSection)
