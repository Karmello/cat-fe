import React from 'react'
import { shallow } from 'enzyme'

import { NewQuestion } from './index'
import { newQuestionMock } from 'mocks/questions'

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

describe('NewQuestion variant', () => {
  //
  afterAll(() => jest.clearAllMocks())

  const props = {
    formValues: newQuestionMock,
    reset: () => null,
    handleSubmit: () => null,
    pristine: true,
    submitting: true,
  }

  it('should shallow render', () => {
    const wrapper = shallow(<NewQuestion {...props} />)
    expect(wrapper).toMatchSnapshot()
  })
})
