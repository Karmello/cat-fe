import React from 'react'
import { shallow } from 'enzyme'

import QuestionField from './index'
import { dbQuestionMock } from 'mocks/questions'

xdescribe('QuestionField component', () => {
  //
  it('should shallow render when not editable', () => {
    const wrapper = shallow(<QuestionField text={dbQuestionMock.text} />)
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render when editable', () => {
    const wrapper = shallow(<QuestionField editable />)
    expect(wrapper).toMatchSnapshot()
  })
})
