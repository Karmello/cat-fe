import React from 'react'
import { shallow } from 'enzyme'

import SaveUserForm from './index'

describe('SaveUserForm component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<SaveUserForm />)
    expect(wrapper).toMatchSnapshot()
  })
})
