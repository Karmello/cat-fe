import React from 'react'
import { shallow } from 'enzyme'

import Title from './index'

describe('Title component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<Title title="title" closeAppModal={() => null} />)
    expect(wrapper).toMatchSnapshot()
  })
})
