import React from 'react'
import { shallow } from 'enzyme'

import CreateQuestionForm from './index'

describe('CreateQuestionForm', () => {
  //
  const props = {
    onPreview: () => null,
    onGoBack: () => null,
    onSubmit: () => null,
    onAddAnswer: () => null,
    onRemoveAnswer: () => null,
    currentViewNum: 1,
    currentNumOfAnswers: 2,
    currentPreviewAnswers: [],
    setCurrentPreviewAnswers: () => null,
  }

  it('should shallow render', () => {
    const wrapper = shallow(<CreateQuestionForm {...props} />)
    expect(wrapper).toMatchSnapshot()
  })
})
