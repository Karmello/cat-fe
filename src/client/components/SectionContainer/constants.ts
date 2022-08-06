import { PageKey, FormName } from 'client/utils'
import i18n from 'client/dictionary/i18n'

const { t } = i18n

export const PAGE_SECTIONS_CONFIG = {
  [PageKey.HomePage]: {
    iconName: 'handshake outline',
    header: t('homePage.header'),
  },
  [PageKey.BrowseQuestionsPage]: {
    iconName: 'search',
    header: t('browseQuestionsPage.header'),
    expanded: true,
  },
  [PageKey.CreateQuestionPage]: {
    iconName: 'write',
    header: t('createQuestionPage.header'),
  },
  [PageKey.ProfilePage]: {
    iconName: 'user',
    header: t('profilePage.header'),
  },
  [PageKey.SettingsPage]: {
    iconName: 'settings',
    header: t('settingsPage.header'),
  },
  [FormName.AuthenticationForm]: {
    iconName: 'user circle',
    header: t('authPage.login.header'),
  },
  [FormName.RegistrationForm]: {
    iconName: 'user plus',
    header: t('authPage.register.header'),
  },
}
