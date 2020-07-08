import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import QuestionModal from './index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('QuestionModal component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal.WrappedComponent
        isLoading={false}
        appModalQuestionId="1234"
        questions={{ data: [dbQuestionMock] }}
        freshQuestion={dbQuestionMock}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
