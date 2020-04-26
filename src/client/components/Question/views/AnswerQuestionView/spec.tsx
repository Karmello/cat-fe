import React from 'react'
import { shallow } from 'enzyme'

import AnswerQuestionView from './index'
import { dbQuestionMock } from 'mocks/index'

describe('AnswerQuestionView', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <AnswerQuestionView inputData={dbQuestionMock} onAnswerButtonClick={jest.fn()} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
