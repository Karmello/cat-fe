import { Lang } from 'shared/utils/index'

const lang = Lang[process.env.APP_LANG].toLowerCase()

const app = require(`./${lang}/app`).default
const authPage = require(`./${lang}/authPage`).default
const browseQuestionsPage = require(`./${lang}/browseQuestionsPage`).default
const common = require(`./${lang}/common`).default
const createQuestionPage = require(`./${lang}/createQuestionPage`).default
const errorPage = require(`./${lang}/errorPage`).default
const homePage = require(`./${lang}/homePage`).default
const modals = require(`./${lang}/modals`).default
const profilePage = require(`./${lang}/profilePage`).default
const questionPage = require(`./${lang}/questionPage`).default
const rootPage = require(`./${lang}/rootPage`).default
const settingsPage = require(`./${lang}/settingsPage`).default
const donationPage = require(`./${lang}/donationPage`).default
const aboutPage = require(`./${lang}/aboutPage`).default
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
  donationPage,
  aboutPage,
  forms,
}
