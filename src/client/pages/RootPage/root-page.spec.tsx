import { render } from 'client/setup/test-utils'
import { getStore } from 'client/store'
import { getHistory } from 'client/setup/render'
import { PageKey } from 'client/utils'
import pageConfig from 'client/setup/page-config'

import RootPage from './root-page'

const getState = () => {
  return getStore().getState()
}

describe('RootPage component', () => {
  describe('User not authorized', () => {
    describe('should be redirected to auth-page when entering', () => {
      it('root-page', () => {
        render(<RootPage />)
        expect(getState().app.currenPageKey === PageKey.AuthPage)
      })
      it('home-page', () => {
        getHistory().push(pageConfig[PageKey.HomePage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey === PageKey.AuthPage)
      })
      it('browse-questions-page', () => {
        getHistory().push(pageConfig[PageKey.BrowseQuestionsPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey === PageKey.AuthPage)
      })
      it('create-question-page', () => {
        getHistory().push(pageConfig[PageKey.CreateQuestionPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey === PageKey.AuthPage)
      })
      it('about-page', () => {
        getHistory().push(pageConfig[PageKey.AbouPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey === PageKey.AuthPage)
      })
      it('error-page', () => {
        getHistory().push(pageConfig[PageKey.ErrorPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey === PageKey.AuthPage)
      })
      it('profile-page', () => {
        getHistory().push(pageConfig[PageKey.ProfilePage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey === PageKey.AuthPage)
      })
      it('settings-page', () => {
        getHistory().push(pageConfig[PageKey.SettingsPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey === PageKey.AuthPage)
      })
      it('unknown page', () => {
        getHistory().push('/xyz')
        render(<RootPage />)
        expect(getState().app.currenPageKey === PageKey.AuthPage)
      })
    })
    describe('should be able to enter target page when entering', () => {
      it('question-page', () => {
        getHistory().push(pageConfig[PageKey.QuestionPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey === PageKey.QuestionPage)
      })
    })
  })
})
