import React from 'react'
import { shallow } from 'enzyme'

import { AnswerQuestion } from './index'
import { newQuestionMock, newAnswerMock } from 'mocks/index'

describe('AnswerQuestion variant', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <AnswerQuestion inputData={newQuestionMock} formValues={newAnswerMock} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
