import React from 'react'
import { shallow } from 'enzyme'

import { dbUserMock } from 'mocks/index'
import CreateQuestionForm from './index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('CreateQuestionForm', () => {
  //
  const props = {
    userData: dbUserMock,
  }

  it('should shallow render', () => {
    const wrapper = shallow(<CreateQuestionForm {...props} />)
    expect(wrapper).toMatchSnapshot()
  })
})
