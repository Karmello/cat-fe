import React from 'react'
import { shallow } from 'enzyme'

import AutoComplete from './index'

describe('AutoComplete component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<AutoComplete name="name" label="label" data={[]} change={() => {}} />)
    expect(wrapper).toMatchSnapshot()
  })
})
