import React from 'react'
import { Segment, Header, Icon, Label } from 'semantic-ui-react'

import { TBrowseQuestionsFormValues, TRemoteData, PageKey, FormName } from 'utils/index'
import dict from 'dictionary/index'

type TProps = {
  name: PageKey | FormName
  browseQuestionsForm?: TBrowseQuestionsFormValues
  remoteData?: TRemoteData
  onRemoveUsername?: () => void
}

const config = {
  [PageKey.HomePage]: {
    iconName: 'handshake outline',
    header: dict.homePage.header,
    headerAlign: 'center',
  },
  [PageKey.BrowseQuestionsPage]: {
    iconName: 'search',
    header: dict.browseQuestionsPage.header,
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

export default ({ name, browseQuestionsForm, remoteData, onRemoveUsername }: TProps) => {
  //
  const { iconName, header, headerAlign } = config[name]

  const showUserFilter =
    browseQuestionsForm && browseQuestionsForm.userFilter && name === PageKey.BrowseQuestionsPage

  return (
    <>
      <Segment tertiary style={{ height, padding: '0 20px 0 20px' }} attached="top">
        <Header as="h4" textAlign={headerAlign}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              height,
              position: 'relative',
              top: '1px',
            }}
          >
            <div style={{ flex: 1 }}>
              <Icon name={iconName} color="blue" />
              {header}
            </div>
            {showUserFilter && (
              <div>
                <Label size="large">
                  {remoteData.profileData && remoteData.profileData.user.username}
                  <Icon name="delete" onClick={onRemoveUsername} />
                </Label>
              </div>
            )}
          </div>
        </Header>
      </Segment>
    </>
  )
}
