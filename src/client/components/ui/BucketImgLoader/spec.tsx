import React from 'react'
import { shallow } from 'enzyme'

import BucketImgLoader from './index'

describe('BucketImgLoader component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<BucketImgLoader src="" />)
    expect(wrapper).toMatchSnapshot()
  })
})
