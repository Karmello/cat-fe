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
  const remoteData = {
    questions: {
      count: 1,
      data: [dbQuestionMock],
    },
    newQuestion: dbQuestionMock,
    stats: {
      count: {
        users: 0,
        questions: 0,
        answers: 0,
      },
    },
  }

  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionModal currentQuestionId="123412341234123412341234" remoteData={remoteData} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
