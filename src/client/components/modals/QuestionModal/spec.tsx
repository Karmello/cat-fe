import React from 'react'
import { render } from 'enzyme'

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
    freshQuestion: dbQuestionMock,
    stats: {
      count: {
        users: 0,
        questions: 0,
        answers: 0,
      },
    },
  }

  it('should render', () => {
    const wrapper = render(<QuestionModal currentQuestionId="1234" remoteData={remoteData} />)
    expect(wrapper).toMatchSnapshot()
  })
})
