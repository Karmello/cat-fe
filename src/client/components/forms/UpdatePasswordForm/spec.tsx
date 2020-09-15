import React from 'react'
import { shallow } from 'enzyme'

import UpdatePasswordForm from './index'

describe('UpdatePasswordForm component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<UpdatePasswordForm dispatch={jest.fn()} />)
    expect(wrapper).toMatchSnapshot()
  })
})
