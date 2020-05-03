import React from 'react'
import { shallow } from 'enzyme'

import EditableAnswer from './index'

describe('EditableAnswer component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(
      <EditableAnswer currentNumOfAnswers={3} setCurrentNumOfAnswers={() => null} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
