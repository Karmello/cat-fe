import React, { ReactChild, useState } from 'react'
import { connect } from 'react-redux'
import { Segment, Divider, Header, Icon, Label } from 'semantic-ui-react'

import { IUser } from 'shared/utils/index'
import { TStore, PageKey, FormName } from 'utils/index'
import dict from 'dictionary/index'

type TProps = {
  name: PageKey | FormName
  noTopSpacing?: boolean
  onRemoveUsername?: () => void
  children: ReactChild | ReactChild[]
  profileData: { user: IUser }
  userFilter: {}
}

const config = {
  [PageKey.HomePage]: {
    iconName: 'handshake outline',
    header: dict.homePage.header,
  },
  [PageKey.BrowseQuestionsPage]: {
    iconName: 'search',
    header: dict.browseQuestionsPage.header,
    expanded: true,
  },
  [PageKey.CreateQuestionPage]: {
    iconName: 'write',
    header: dict.createQuestionPage.header,
  },
  [PageKey.ProfilePage]: {
    iconName: 'user',
    header: dict.profilePage.header,
  },
  [PageKey.SettingsPage]: {
    iconName: 'settings',
    header: dict.settingsPage.header,
  },
  [PageKey.DonationPage]: {
    iconName: 'money bill alternate outline',
    header: dict.donationPage.header,
  },
  [FormName.SaveUserForm]: {
    iconName: 'user plus',
    header: dict.authPage.register.header,
  },
  [FormName.AuthenticationForm]: {
    iconName: 'user circle',
    header: dict.authPage.login.header,
  },
}

const height = '50px'

const MyPageSection = (props: TProps) => {
  //
  const { name, onRemoveUsername, profileData, userFilter } = props
  const { iconName, header } = config[name]

  const showUserFilter = userFilter && name === PageKey.BrowseQuestionsPage
  const expandable = config[name].expanded !== undefined

  const [isExpanded, setIsExpanded] = useState<boolean>(config[name].expanded)

  const toggleExpansion = () => {
    config[name].expanded = !isExpanded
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
                  {profileData && profileData.user.username}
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
    </>
  )
}

export default connect((store: TStore) => ({
  profileData: store.remoteData.profileData,
  userFilter: store.form[FormName.BrowseQuestionsForm].userFilter,
}))(MyPageSection)
