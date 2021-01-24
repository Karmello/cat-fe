import React from 'react'
import { mount } from 'enzyme'
import { Button } from 'semantic-ui-react'

import { dbUserMock, dbStatsMock, dbStatsMock2 } from 'mocks/index'
import pageConfig from 'client/components/pages/index'
import { PageKey } from 'utils/index'
import HomePage from './index'

const push = jest.fn()
const dispatch = jest.fn()

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: path => push(path),
  }),
}))

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => dispatch,
}))

jest.mock('client/http/index', () => ({
  readStats: () => Promise.resolve({ data: 'data' }),
}))

jest.mock('client/store/index', () => ({
  getStore: () => ({
    dispatch,
    getState: () => ({
      environment: {
        API_URL: '/test',
      },
      configuration: {
        authToken: 'abcd',
      },
      app: {
        currentPageKey: PageKey.HomePage,
      },
    }),
  }),
}))

jest.mock('client/render/index', () => ({
  getHistory: () => ({
    push,
  }),
}))

describe('HomePage component', () => {
  //
  let basicWrapper

  beforeEach(() => jest.clearAllMocks())

  it('should mount when user provider', done => {
    const wrapper = mount(<HomePage.WrappedComponent user={dbUserMock} stats={dbStatsMock} />)
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      expect(dispatch).toHaveBeenCalledTimes(1)
      done()
    }, 1000)
  })

  it('should mount when no user provider', done => {
    basicWrapper = mount(<HomePage.WrappedComponent user={null} stats={dbStatsMock2} />)
    setTimeout(() => {
      expect(basicWrapper).toMatchSnapshot()
      done()
    }, 1000)
  })

  it('should run goToAuthPage method', () => {
    const onClick = basicWrapper.find(Button).prop('onClick')
    onClick()
    expect(push).toHaveBeenCalledWith(pageConfig[PageKey.AuthPage].path)
  })
})
