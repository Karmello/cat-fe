import React from 'react'
import { shallow } from 'enzyme'

import ImageLoader from './index'

describe('ImageLoader component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<ImageLoader src="" />)
    expect(wrapper).toMatchSnapshot()
  })
})
