import React from 'react'
import { shallow } from 'enzyme'

import SelectableAnswer from './index'
import { dbQuestionMock, answerMock } from 'mocks/questions'

describe('SelectableAnswer component', () => {
  //
  let tempMultipleChoice
  beforeAll(() => (tempMultipleChoice = dbQuestionMock.options.multipleChoice))
  afterAll(() => (dbQuestionMock.options.multipleChoice = tempMultipleChoice))

  it('should shallow render when single choice mode on', () => {
    dbQuestionMock.options.multipleChoice = false
    const wrapper = shallow(<SelectableAnswer formValues={answerMock} inputData={dbQuestionMock} />)
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render when multiple choice mode on', () => {
    dbQuestionMock.options.multipleChoice = true
    const wrapper = shallow(<SelectableAnswer formValues={answerMock} inputData={dbQuestionMock} />)
    expect(wrapper).toMatchSnapshot()
  })
})
