import React from 'react'
import { Provider } from 'react-redux'
import { mount } from 'enzyme'

import { Env } from 'shared/utils/index'
import { PageKey } from 'utils/index'
import createStore from 'client/store/index'
import pageConfig from 'client/components/pages'
import App from './index'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: jest.fn(),
  }),
  useLocation: () => ({
    pathname: pageConfig[PageKey.RootPage].path,
  }),
}))

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

const removeChild = jest.fn()

describe('App component', () => {
  //
  let store

  beforeAll(() => {
    store = createStore({
      configuration: {
        serverSideRendered: false,
      },
      app: {
        currentPageKey: PageKey.AuthPage,
        isLoading: false,
        currentQuestionId: null,
        showNoAccessModal: false,
        snackBar: {},
        error: null,
      },
    })
  })

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should mount', () => {
    const wrapper = mount(
      <Provider store={store}>
        <App />
      </Provider>
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should mount', () => {
    process.env.NODE_ENV = Env.Local
    document.querySelector = () => ({
      parentElement: {
        removeChild,
      },
    })
    const wrapper = mount(
      <Provider store={store}>
        <App />
      </Provider>
    )
    expect(wrapper).toMatchSnapshot()
    expect(removeChild).toHaveBeenCalledTimes(1)
  })
})
