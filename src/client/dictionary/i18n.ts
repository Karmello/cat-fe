import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import { Lang } from 'atw-shared/utils'

import abouPageDict from 'client/pages/AboutPage/dict'
import authPageDict from 'client/pages/AuthPage/dict'
import browseQuestionsPageDict from 'client/pages/BrowseQuestionsPage/dict'
import createQuestionPageDict from 'client/pages/CreateQuestionPage/dict'
import errorPageDict from 'client/pages/ErrorPage/dict'
import homePageDict from 'client/pages/HomePage/dict'
import profilePageDict from 'client/pages/ProfilePage/dict'
import questionPageDict from 'client/pages/QuestionPage/dict'
import rootPageDict from 'client/pages/RootPage/dict'
import settingsPageDict from 'client/pages/SettingsPage/dict'

import appDict from 'client/components/App/dict'

import commonDict from 'client/dictionary/common'

const resources = {
  [Lang.EN]: {
    translation: {
      abouPage: abouPageDict[Lang.EN],
      authPage: authPageDict[Lang.EN],
      browseQuestionsPage: browseQuestionsPageDict[Lang.EN],
      createQuestionPage: createQuestionPageDict[Lang.EN],
      errorPage: errorPageDict[Lang.EN],
      homePage: homePageDict[Lang.EN],
      profilePage: profilePageDict[Lang.EN],
      questionPage: questionPageDict[Lang.EN],
      rootPage: rootPageDict[Lang.EN],
      settingsPage: settingsPageDict[Lang.EN],
      app: appDict[Lang.EN],
      common: commonDict[Lang.EN],
    },
  },
}

i18next.use(initReactI18next).init({
  resources,
  lng: Lang.EN,
  interpolation: {
    escapeValue: false,
  },
})

export default i18next
