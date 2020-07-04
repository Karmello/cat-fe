import React from 'react'
import { shallow } from 'enzyme'

import TextField from './index'

describe('TextField component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<TextField meta={{ touched: false, invalid: false, error: '' }} />)
    expect(wrapper).toMatchSnapshot()
  })
})
