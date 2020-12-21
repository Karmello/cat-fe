/* istanbul ignore file */

import { MAX_NUM_OF_ANSWERS, Filter } from 'shared/utils/index'
import { humanizeDateTime } from 'client/helpers'

import common from './common'
import appBar from './appBar'
import appFooter from './appFooter'
import modals from './modals'
import homePage from './homePage'
import authPage from './authPage'
import browseQuestionsPage from './browseQuestionsPage'
import createQuestionPage from './createQuestionPage'
import settingsPage from './settingsPage'

export default {
  common,
  appBar,
  appFooter,
  modals,
  homePage,
  authPage,
  browseQuestionsPage,
  createQuestionPage,
  settingsPage,
  accountActivationInfo: 'Please confirm your email address in order to activate your account.',
  actionNotAllowedReasonOne:
    "Sorry, you're not allowed to do this. Please register or log in first.",
  actionNotAllowedReasonTwo:
    "Sorry, you're not allowed to do this. Please activate your account first.",
  dateOfBirthFormat: 'DD-MM-YYYY',
  deleteQuestionWarning: "You're about to delete your question. Are you sure you wanna do this ?",
  deleting: 'Deleting ...',
  error: 'Error',
  info: 'Info',
  itemFound: 'item found',
  justAsked: "You've just asked",
  noSuchUserFound: 'No such user found.',
  saved: 'Saved !',
  saving: 'Saving ...',
  searchCriteria: 'Search criteria',
  searching: 'Searching ...',
  searchQuestionsInfo:
    'To make your search more accurate, you can provide space separated keywords and choose to expect either all of them or at least one to be a part of question.',
  select: 'Select ...',
  send: 'Send',
  sent: 'Sent',
  somethingWentWrong: 'Looks like something went wrong. The app will reload now ...',
  submitting: 'Submitting ...',
  youCanAddUpToNumOfAnswers: `You can add up to ${MAX_NUM_OF_ANSWERS} answers.`,
  yourTokenExpired:
    'Looks like your session expired. You will have to log in again. The app will reload now ...',
  get: {
    answerLabel: (i: number) => `${i + 1}`,
    answerNumber: (no: number): string => `Answer ${no}`,
    answeredTimesInfo: (votes: number) => {
      if (votes === 0) return 'Not yet answered'
      return `Answered ${votes} time${votes !== 1 ? 's' : ''}`
    },
    creationDateInfo: (timestamp: number) => `Created ${humanizeDateTime(timestamp)}`,
    itemsFoundText: (count: number, username: string, filter: Filter): string => {
      const filterMap = {
        [Filter.All]: 'in total',
        [Filter.Created]: `${username || 'you'} created`,
        [Filter.Answered]: 'you answered',
        [Filter.NotAnswered]: 'you not yet answered',
        [Filter.Watched]: 'you watching',
      }
      return (count > 1 ? 'items ' : 'item ') + filterMap[filter]
    },
    pageNo: (pageNo: number) => `Page #${pageNo}`,
    previewQuestionInfo: (maxSelectable: number) =>
      `This is how your question will look like. It will be possible to select ${maxSelectable} answer${
        maxSelectable > 1 ? 's.' : '.'
      }`,
    totalVotesText: (total: number) => `${total}x in total`,
    usersQuestionsText: (username: string) => `${username}'s questions`,
    userSinceInfo: (timestamp: number) => `Joined ${humanizeDateTime(timestamp)}`,
  },
}
