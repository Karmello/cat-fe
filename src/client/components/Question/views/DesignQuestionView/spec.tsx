import React from 'react'
import { shallow } from 'enzyme'

import DesignQuestionView from './index'
import { newQuestionMock } from 'mocks/index'

describe('DesignQuestionView', () => {
  //
  const props = {
    currentNumOfAnswers: 3,
    pristine: false,
    submitting: false,
    setCurrentNumOfAnswers: () => null,
    onValidationSuccess: () => null,
    handleSubmit: () => null,
    reset: () => null,
    formValues: newQuestionMock,
  }

  it('should shallow render', () => {
    const wrapper = shallow(<DesignQuestionView {...props} />)
    expect(wrapper).toMatchSnapshot()
  })
})
