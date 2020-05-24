import React from 'react'
import { shallow } from 'enzyme'

import CreateQuestionPage from './index'

describe('CreateQuestionPage component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<CreateQuestionPage />)
    expect(wrapper).toMatchSnapshot()
  })
})
