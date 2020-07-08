import React from 'react'
import { shallow } from 'enzyme'

import QuestionAvatar from './index'

describe('QuestionAvatar component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<QuestionAvatar no={100} />)
    expect(wrapper).toMatchSnapshot()
  })
})
