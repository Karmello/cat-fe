import React from 'react'
import { shallow, mount } from 'enzyme'

import RootPage from './index'
import pageConfig from 'client/components/pages'
import { PageKey, REQUEST_DELAY } from 'utils/index'
import { dbUserMock } from 'mocks/index'

const setInitialLoad = jest.fn()
const dispatch = jest.fn()
const push = jest.fn()
const promiseMock = jest.fn(() => Promise.resolve())
let pathname = pageConfig[PageKey.RootPage].path

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push,
  }),
  useLocation: () => ({
    pathname,
  }),
}))

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => dispatch,
}))

jest.mock('client/http/index', () => ({
  authenticateUserRequest: () => promiseMock(),
}))

jest.mock('client/render/index', () => ({
  getHistory: () => ({
    push,
  }),
}))

jest.mock('client/store/index', () => ({
  getStore: () => ({
    dispatch,
    getState: () => ({
      app: {
        isMakingRequest: false,
      },
    }),
  }),
}))

describe('RootPage component', () => {
  //
  beforeEach(() => jest.clearAllMocks())

  it('should shallow render', () => {
    const wrapper = shallow(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={false}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.RootPage}
        userData={dbUserMock}
      />
    )
    expect(wrapper).toMatchSnapshot()
    expect(wrapper.text()).toEqual('')
  })

  it('should shallow render', () => {
    const wrapper = shallow(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={true}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.ErrorPage}
        userData={dbUserMock}
      />
    )
    expect(wrapper).toMatchSnapshot()
    expect(wrapper.text()).toEqual('')
  })

  it('should shallow render', done => {
    const wrapper = shallow(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={true}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.HomePage}
        userData={dbUserMock}
      />
    )
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      expect(wrapper.text()).not.toEqual('')
      expect(setInitialLoad).toHaveBeenCalledTimes(0)
      done()
    })
  })

  it('should mount', done => {
    const wrapper = mount(
      <RootPage.WrappedComponent
        authToken={null}
        initialLoad={true}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.RootPage}
        userData={dbUserMock}
      />
    )
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      expect(dispatch).toHaveBeenCalledTimes(2)
      expect(push).toHaveBeenCalledTimes(1)
      expect(push).toHaveBeenCalledWith(pageConfig[PageKey.AuthPage].path)
      done()
    }, REQUEST_DELAY)
  })

  it('should mount', () => {
    const wrapper = mount(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={false}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.RootPage}
        userData={dbUserMock}
      />
    )
    expect(wrapper).toMatchSnapshot()
    expect(wrapper.text()).toEqual('')
    expect(dispatch).toHaveBeenCalledTimes(0)
    expect(push).toHaveBeenCalledTimes(0)
  })

  it('should mount', () => {
    pathname = '/abc'
    const wrapper = mount(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={false}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.RootPage}
        userData={dbUserMock}
      />
    )
    expect(wrapper).toMatchSnapshot()
    expect(wrapper.text()).toEqual('')
    expect(dispatch).toHaveBeenCalledTimes(1)
    expect(push).toHaveBeenCalledTimes(1)
  })

  it('should mount', () => {
    pathname = pageConfig[PageKey.BrowseQuestionsPage].path
    const wrapper = mount(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={false}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.RootPage}
        userData={dbUserMock}
      />
    )
    expect(wrapper).toMatchSnapshot()
    expect(wrapper.text()).toEqual('')
    expect(dispatch).toHaveBeenCalledTimes(1)
    expect(push).toHaveBeenCalledTimes(0)
  })

  it('should mount', done => {
    pathname = pageConfig[PageKey.AuthPage].path
    const wrapper = mount(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={true}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.RootPage}
        userData={null}
      />
    )
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      expect(wrapper.text()).toEqual('')
      expect(dispatch).toHaveBeenCalledTimes(2)
      expect(push).toHaveBeenCalledTimes(1)
      done()
    }, REQUEST_DELAY)
  })

  it('should mount', done => {
    pathname = pageConfig[PageKey.CreateQuestionPage].path
    const wrapper = mount(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={true}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.RootPage}
        userData={null}
      />
    )
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      expect(wrapper.text()).toEqual('')
      expect(dispatch).toHaveBeenCalledTimes(2)
      expect(push).toHaveBeenCalledTimes(0)
      done()
    }, REQUEST_DELAY)
  })

  it('should mount', done => {
    pathname = pageConfig[PageKey.CreateQuestionPage].path
    promiseMock.mockImplementationOnce(() => Promise.reject())
    const wrapper = mount(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={true}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.RootPage}
        userData={null}
      />
    )
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      expect(wrapper.text()).toEqual('')
      expect(dispatch).toHaveBeenCalledTimes(0)
      expect(push).toHaveBeenCalledTimes(0)
      done()
    }, REQUEST_DELAY)
  })

  it('should mount', done => {
    pathname = pageConfig[PageKey.CreateQuestionPage].path
    const wrapper = mount(
      <RootPage.WrappedComponent
        authToken="1234"
        initialLoad={true}
        setInitialLoad={setInitialLoad}
        currentPageKey={PageKey.RootPage}
        userData={dbUserMock}
      />
    )
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      expect(wrapper.text()).toEqual('')
      expect(dispatch).toHaveBeenCalledTimes(0)
      expect(push).toHaveBeenCalledTimes(0)
      done()
    }, REQUEST_DELAY)
  })
})
