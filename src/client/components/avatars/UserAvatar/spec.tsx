import React from 'react'
import { shallow } from 'enzyme'

import { Sex } from 'shared/utils/index'
import UserAvatar from './index'

describe('UserAvatar component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<UserAvatar sex={'F' as Sex} />)
    expect(wrapper).toMatchSnapshot()
  })
})
