import { render, waitFor } from 'client/setup/test-utils'
import { getStore } from 'client/store'
import { getHistory } from 'client/setup/render'
import { PageKey } from 'client/utils'
import pageConfig from 'client/setup/page-config'
import { setLocalItem } from 'client/helpers'
import { X_AUTH_TOKEN } from 'atw-shared/utils'

import RootPage from './root-page'

jest.mock('client/http', () => {
  const original = jest.requireActual('client/http')
  return {
    ...original,
    authenticateUserRequest: jest.fn(() =>
      Promise.resolve({
        config: { registeredAt: 1592498322000, confirmed: false },
        _id: '5eeb989252c1dc555c2d676e',
        email: 'sophie.dee@gmail.com',
        username: 'SophieDee',
        dateOfBirth: '1984-01-17',
        country: 'GB',
        sex: 'F',
      })
    ),
  }
})

const getState = () => {
  return getStore().getState()
}

describe('RootPage component', () => {
  describe('User not authorized', () => {
    describe('should be redirected to auth-page when directly entering ...', () => {
      it('root-page', () => {
        render(<RootPage />)
        expect(getState().app.currenPageKey).toBe(PageKey.AuthPage)
      })
      it('home-page', () => {
        getHistory().push(pageConfig[PageKey.HomePage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey).toBe(PageKey.AuthPage)
      })
      it('browse-questions-page', () => {
        getHistory().push(pageConfig[PageKey.BrowseQuestionsPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey).toBe(PageKey.AuthPage)
      })
      it('create-question-page', () => {
        getHistory().push(pageConfig[PageKey.CreateQuestionPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey).toBe(PageKey.AuthPage)
      })
      it('about-page', () => {
        getHistory().push(pageConfig[PageKey.AboutPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey).toBe(PageKey.AuthPage)
      })
      it('error-page', () => {
        getHistory().push(pageConfig[PageKey.ErrorPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey).toBe(PageKey.AuthPage)
      })
      it('profile-page', () => {
        getHistory().push(pageConfig[PageKey.ProfilePage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey).toBe(PageKey.AuthPage)
      })
      it('settings-page', () => {
        getHistory().push(pageConfig[PageKey.SettingsPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey).toBe(PageKey.AuthPage)
      })
      it('unknown page', () => {
        getHistory().push('/xyz')
        render(<RootPage />)
        expect(getState().app.currenPageKey).toBe(PageKey.AuthPage)
      })
    })
    describe('should be able to navigate to target page when directly entering ...', () => {
      it('question-page', () => {
        getHistory().push(pageConfig[PageKey.QuestionPage].path)
        render(<RootPage />)
        expect(getState().app.currenPageKey).toBe(PageKey.QuestionPage)
      })
    })
  })
  describe('User authorized', () => {
    describe('should be able to navigate to target page when directly entering ...', () => {
      it('home-page', () => {
        setLocalItem(X_AUTH_TOKEN, 'example-token')
        getHistory().push(pageConfig[PageKey.HomePage].path)
        render(<RootPage />)
        waitFor(() => expect(getState().app.currenPageKey).toBe(PageKey.HomePage))
      })
      it('browse-questions-page', () => {
        setLocalItem(X_AUTH_TOKEN, 'example-token')
        getHistory().push(pageConfig[PageKey.BrowseQuestionsPage].path)
        render(<RootPage />)
        waitFor(() =>
          expect(getState().app.currenPageKey).toBe(PageKey.BrowseQuestionsPage)
        )
      })
      it('create-question-page', () => {
        setLocalItem(X_AUTH_TOKEN, 'example-token')
        getHistory().push(pageConfig[PageKey.CreateQuestionPage].path)
        render(<RootPage />)
        waitFor(() =>
          expect(getState().app.currenPageKey).toBe(PageKey.CreateQuestionPage)
        )
      })
      it('about-page', () => {
        setLocalItem(X_AUTH_TOKEN, 'example-token')
        getHistory().push(pageConfig[PageKey.AboutPage].path)
        render(<RootPage />)
        waitFor(() => expect(getState().app.currenPageKey).toBe(PageKey.AboutPage))
      })
      it('profile-page', () => {
        setLocalItem(X_AUTH_TOKEN, 'example-token')
        getHistory().push(pageConfig[PageKey.ProfilePage].path)
        render(<RootPage />)
        waitFor(() => expect(getState().app.currenPageKey).toBe(PageKey.ProfilePage))
      })
      it('settings-page', () => {
        setLocalItem(X_AUTH_TOKEN, 'example-token')
        getHistory().push(pageConfig[PageKey.SettingsPage].path)
        render(<RootPage />)
        waitFor(() => expect(getState().app.currenPageKey).toBe(PageKey.SettingsPage))
      })
    })
    describe('should be redirected to home-page when directly entering ...', () => {
      it('root-page', () => {
        setLocalItem(X_AUTH_TOKEN, 'example-token')
        getHistory().push(pageConfig[PageKey.RootPage].path)
        render(<RootPage />)
        waitFor(() => expect(getState().app.currenPageKey).toBe(PageKey.HomePage))
      })
      it('error-page', () => {
        setLocalItem(X_AUTH_TOKEN, 'example-token')
        getHistory().push(pageConfig[PageKey.ErrorPage].path)
        render(<RootPage />)
        waitFor(() => expect(getState().app.currenPageKey).toBe(PageKey.HomePage))
      })
      it('unknown page', () => {
        setLocalItem(X_AUTH_TOKEN, 'example-token')
        getHistory().push('/xyz')
        render(<RootPage />)
        waitFor(() => expect(getState().app.currenPageKey).toBe(PageKey.HomePage))
      })
    })
  })
})
