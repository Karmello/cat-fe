import React from 'react'
import { shallow } from 'enzyme'

import NoAccessModal from './index'

describe('NoAccessModal component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<NoAccessModal isOpen={false} doClose={() => null} />)
    expect(wrapper).toMatchSnapshot()
  })
})
