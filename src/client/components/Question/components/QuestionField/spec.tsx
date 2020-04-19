import React from 'react'
import { shallow } from 'enzyme'

import QuestionField from './index'
import { newQuestionMock } from 'mocks/questions'

describe('QuestionField component', () => {
  //
  it('should shallow render when not editable', () => {
    const wrapper = shallow(<QuestionField inputData={newQuestionMock} />)
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render when editable', () => {
    const wrapper = shallow(<QuestionField editable inputData={newQuestionMock} />)
    expect(wrapper).toMatchSnapshot()
  })
})
