import { Lang } from 'atw-shared/utils'

const lang = Lang[process.env.APP_LANG].toLowerCase()

const app = require(`./${lang}/app`).default
const authPage = require(`./${lang}/auth-page`).default
const browseQuestionsPage = require(`./${lang}/browse-questions-page`).default
const common = require(`./${lang}/common`).default
const createQuestionPage = require(`./${lang}/create-question-page`).default
const errorPage = require(`./${lang}/error-page`).default
const homePage = require(`./${lang}/home-page`).default
const modals = require(`./${lang}/modals`).default
const profilePage = require(`./${lang}/profile-page`).default
const questionPage = require(`./${lang}/question-page`).default
const rootPage = require(`./${lang}/root-page`).default
const settingsPage = require(`./${lang}/settings-page`).default
const aboutPage = require(`./${lang}/about-page`).default
const forms = require(`./${lang}/forms`).default

export default {
  app,
  authPage,
  browseQuestionsPage,
  common,
  createQuestionPage,
  errorPage,
  homePage,
  modals,
  profilePage,
  questionPage,
  rootPage,
  settingsPage,
  aboutPage,
  forms,
}
