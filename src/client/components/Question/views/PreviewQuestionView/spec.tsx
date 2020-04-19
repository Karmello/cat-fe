import React from 'react'
import { shallow } from 'enzyme'

import PreviewQuestionView from './index'
import { newQuestionMock } from 'mocks/index'

describe('PreviewQuestionView', () => {
  //
  const props = {
    onBackButtonClick: () => null,
    onCreateButtonClick: () => null,
    formValues: newQuestionMock,
  }

  it('should shallow render', () => {
    const wrapper = shallow(<PreviewQuestionView {...props} currentNumOfAnswers={3} />)
    expect(wrapper).toMatchSnapshot()
  })
})
