import React from 'react'
import { shallow } from 'enzyme'

import { ExistingQuestion } from './index'
import { newQuestionMock, newAnswerMock } from 'mocks/index'

describe('ExistingQuestion variant', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <ExistingQuestion inputData={newQuestionMock} formValues={newAnswerMock} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
