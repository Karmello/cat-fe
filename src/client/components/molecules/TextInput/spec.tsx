import React from 'react'
import { shallow } from 'enzyme'

import TextInput from './index'
import { dbQuestionMock } from 'mocks/questions'

describe('TextInput component', () => {
  //
  it('should shallow render when not editable', () => {
    const wrapper = shallow(<TextInput text={dbQuestionMock.text} />)
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render when editable', () => {
    const wrapper = shallow(<TextInput name="name" label="label" maxLength={50} />)
    expect(wrapper).toMatchSnapshot()
  })
})
