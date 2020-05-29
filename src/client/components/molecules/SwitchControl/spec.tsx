import React from 'react'
import { shallow } from 'enzyme'

import SwitchControl from './index'

describe('SwitchControl component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <SwitchControl labels={['label1', 'label2']} labelPlacement="start" onChange={() => null} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
