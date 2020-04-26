import React from 'react'
import { shallow } from 'enzyme'

import { ExistingQuestion } from './index'
import { dbQuestionMock, answerMock } from 'mocks/index'

describe('ExistingQuestion variant', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<ExistingQuestion inputData={dbQuestionMock} formValues={answerMock} />)
    expect(wrapper).toMatchSnapshot()
  })
})
