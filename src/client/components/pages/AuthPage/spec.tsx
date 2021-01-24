import React from 'react'
import { mount } from 'enzyme'

import pageConfig from 'client/components/pages/index'
import { PageKey } from 'utils/index'
import AuthPage from './index'
import View from './View'

const push = jest.fn()

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: path => push(path),
  }),
}))

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

jest.mock('client/render/index', () => ({
  getHistory: () => ({
    push,
  }),
}))

jest.mock('client/store/index', () => ({
  getStore: () => ({
    getState: () => ({
      app: {
        isMakingRequest: false,
      },
    }),
  }),
}))

describe('AuthPage component', () => {
  //
  let wrapper

  beforeAll(() => (wrapper = mount(<AuthPage.WrappedComponent />)))
  beforeEach(() => jest.clearAllMocks())

  it('should match snapshot', () => {
    expect(wrapper).toMatchSnapshot()
  })

  it('should run handleReqSuccess method', () => {
    const handleReqSuccess = wrapper.find(View).prop('onAuthSuccess')
    handleReqSuccess()
    expect(push).toHaveBeenCalledWith(pageConfig[PageKey.HomePage].path)
  })
})
