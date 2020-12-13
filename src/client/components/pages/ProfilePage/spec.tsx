import React from 'react'
import { mount } from 'enzyme'

import { dbUserMock } from 'mocks/index'
import ProfilePage from './index'

const listen = jest.fn()

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    location: {
      search: '?_id=1234',
    },
    listen,
  }),
}))

jest.mock('client/http/index', () => ({
  readUser: () => Promise.resolve({ data: { _id: '1234', country: 'PL' } }),
}))

describe('ProfilePage component', () => {
  //
  it('should match snapshot', done => {
    listen.mockImplementation(cb => {
      cb({ search: '?_id=1234' })
      return () => null
    })
    const wrapper = mount(<ProfilePage.WrappedComponent authUser={dbUserMock} />)
    expect(wrapper).toMatchSnapshot()
    done()
  })

  it('should match snapshot', done => {
    listen.mockImplementation(cb => {
      cb({ search: '?x=100' })
      return () => null
    })
    const wrapper = mount(<ProfilePage.WrappedComponent authUser={dbUserMock} />)
    expect(wrapper).toMatchSnapshot()
    done()
  })
})
