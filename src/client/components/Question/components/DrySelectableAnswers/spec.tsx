import React from 'react'
import { shallow } from 'enzyme'

import DrySelectableAnswer from './index'
import { newQuestionMock } from 'mocks/questions'

describe('DrySelectableAnswer component', () => {
  //
  let tempMultipleChoice
  beforeAll(() => (tempMultipleChoice = newQuestionMock.options.multipleChoice))
  afterAll(() => (newQuestionMock.options.multipleChoice = tempMultipleChoice))

  it('should shallow render when single choice mode on', () => {
    newQuestionMock.options.multipleChoice = false
    const wrapper = shallow(
      <DrySelectableAnswer inputData={newQuestionMock} currentNumOfAnswers={3} />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render when multiple choice mode on', () => {
    newQuestionMock.options.multipleChoice = true
    const wrapper = shallow(
      <DrySelectableAnswer inputData={newQuestionMock} currentNumOfAnswers={3} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
