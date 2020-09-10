import React from 'react'
import { shallow } from 'enzyme'

import { dbUserMock } from 'mocks/index'
import CreateQuestionPage from './index'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: jest.fn(),
  }),
}))

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('CreateQuestionPage variant', () => {
  //
  afterAll(() => jest.clearAllMocks())

  const props = {
    userData: dbUserMock,
  }

  it('should shallow render', () => {
    const wrapper = shallow(<CreateQuestionPage.WrappedComponent {...props} />)
    expect(wrapper).toMatchSnapshot()
  })
})
