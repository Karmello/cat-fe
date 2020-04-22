import React from 'react'
import { shallow } from 'enzyme'

import { CreateQuestion } from './index'
import { newQuestionMock } from 'mocks/questions'

describe('CreateQuestion variant', () => {
  //
  const props = {
    formValues: newQuestionMock,
    reset: () => null,
    handleSubmit: () => null,
    pristine: true,
    submitting: true,
  }

  it('should shallow render', () => {
    const wrapper = shallow(<CreateQuestion {...props} />)
    expect(wrapper).toMatchSnapshot()
  })
})
