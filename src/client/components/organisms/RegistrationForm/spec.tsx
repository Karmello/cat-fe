import React from 'react'
import { shallow } from 'enzyme'

import RegistrationForm from './index'

describe('RegistrationForm component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<RegistrationForm />)
    expect(wrapper).toMatchSnapshot()
  })
})
