import React from 'react'
import { Segment, Header, Icon, Divider, Label } from 'semantic-ui-react'

import { TBrowseQuestionsFormValues, TRemoteData, PageKey, FormName } from 'utils/index'
import dict from 'dictionary/index'

type TProps = {
  componentName: PageKey | FormName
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

export default ({ componentName, browseQuestionsForm, remoteData, onRemoveUsername }: TProps) => {
  //
  const { iconName, header, headerAlign } = config[componentName]

  const showUserFilter =
    browseQuestionsForm &&
    browseQuestionsForm.userFilter &&
    componentName === PageKey.BrowseQuestionsPage

  return (
    <>
      <Segment tertiary style={{ height, padding: '0 20px 0 20px' }}>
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
      <Divider hidden />
    </>
  )
}
