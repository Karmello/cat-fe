import React from 'react'
import { shallow } from 'enzyme'

import AuthenticationForm from './index'

describe('AuthenticationForm component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<AuthenticationForm onAuthSuccess={() => null} />)
    expect(wrapper).toMatchSnapshot()
  })
})
