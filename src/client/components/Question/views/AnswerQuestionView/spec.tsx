import React from 'react'
import { shallow } from 'enzyme'

import AnswerQuestionView from './index'
import { existingQuestionMock, newAnswerMock } from 'mocks/index'

describe('AnswerQuestionView', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <AnswerQuestionView inputData={existingQuestionMock} outputData={newAnswerMock} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
