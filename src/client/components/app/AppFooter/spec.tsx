import React from 'react'
import { shallow } from 'enzyme'

import AppFooter from './index'

describe('AppFooter component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<AppFooter />)
    expect(wrapper).toMatchSnapshot()
  })
})
