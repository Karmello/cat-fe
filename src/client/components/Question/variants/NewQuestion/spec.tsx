import React from 'react'
import { shallow } from 'enzyme'

import { NewQuestion } from './index'
import { newQuestionMock } from 'mocks/questions'

describe('NewQuestion variant', () => {
  //
  const props = {
    formValues: newQuestionMock,
    reset: () => null,
    handleSubmit: () => null,
    pristine: true,
    submitting: true,
  }

  it('should shallow render', () => {
    const wrapper = shallow(<NewQuestion {...props} />)
    expect(wrapper).toMatchSnapshot()
  })
})
