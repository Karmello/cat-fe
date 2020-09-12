import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import AnswerQuestionForm from './index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('AnswerQuestionForm component', () => {
  //
  const remoteData = {
    questions: {
      count: 1,
      data: [dbQuestionMock],
    },
    freshQuestion: dbQuestionMock,
    stats: {
      count: {
        users: 0,
        questions: 0,
      },
    },
  }

  it('should shallow render', () => {
    const wrapper = shallow(<AnswerQuestionForm currentQuestionId="1234" remoteData={remoteData} />)
    expect(wrapper).toMatchSnapshot()
  })
})
