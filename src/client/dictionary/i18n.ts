import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import { Lang } from 'atw-shared/utils'

import aboutPageDict from 'client/pages/AboutPage/dict'
import authPageDict from 'client/pages/AuthPage/dict'
import browseQuestionsPageDict from 'client/pages/BrowseQuestionsPage/dict'
import createQuestionPageDict from 'client/pages/CreateQuestionPage/dict'
import homePageDict from 'client/pages/HomePage/dict'
import profilePageDict from 'client/pages/ProfilePage/dict'
import rootPageDict from 'client/pages/RootPage/dict'
import settingsPageDict from 'client/pages/SettingsPage/dict'
import questionsList from 'client/components/QuestionsList/dict'

import appDict from 'client/components/App/dict'
import questionDict from 'client/components/Question/dict'

import commonDict from 'client/dictionary/common'

const resources = {
  [Lang.EN]: {
    translation: {
      common: commonDict[Lang.EN],
      authPage: authPageDict[Lang.EN],
      homePage: homePageDict[Lang.EN],
      aboutPage: aboutPageDict[Lang.EN],
      browseQuestionsPage: browseQuestionsPageDict[Lang.EN],
      createQuestionPage: createQuestionPageDict[Lang.EN],
      profilePage: profilePageDict[Lang.EN],
      rootPage: rootPageDict[Lang.EN],
      settingsPage: settingsPageDict[Lang.EN],
      app: appDict[Lang.EN],
      question: questionDict[Lang.EN],
      questionsList: questionsList[Lang.EN],
    },
  },
  [Lang.PL]: {
    translation: {
      common: commonDict[Lang.PL],
      authPage: authPageDict[Lang.PL],
      homePage: homePageDict[Lang.PL],
      aboutPage: aboutPageDict[Lang.PL],
      browseQuestionsPage: browseQuestionsPageDict[Lang.PL],
      createQuestionPage: createQuestionPageDict[Lang.PL],
      profilePage: profilePageDict[Lang.PL],
      rootPage: rootPageDict[Lang.PL],
      settingsPage: settingsPageDict[Lang.PL],
      app: appDict[Lang.PL],
      question: questionDict[Lang.PL],
      questionsList: questionsList[Lang.PL],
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
