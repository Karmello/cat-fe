import { PageKey, FormName } from 'client/utils'

export const getPageSectionsConfig = dict => {
  return {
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
    [FormName.AuthenticationForm]: {
      iconName: 'user circle',
      header: dict.authPage.login.header,
    },
    [FormName.RegistrationForm]: {
      iconName: 'user plus',
      header: dict.authPage.register.header,
    },
  }
}
