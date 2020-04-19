import React from 'react'
import { shallow } from 'enzyme'

import { CreateQuestion } from './index'
import { newQuestionMock } from 'mocks/questions'

describe('CreateQuestion variant', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<CreateQuestion formValues={newQuestionMock} />)
    expect(wrapper).toMatchSnapshot()
  })
})
