import React from 'react'
import { shallow } from 'enzyme'

import Options from './index'

describe('Options component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <Options currentNumOfAnswers={3} formValues={{ options: {} }} change={() => {}} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
