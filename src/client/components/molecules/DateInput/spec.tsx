import React from 'react'
import { shallow } from 'enzyme'

import DateInput from './index'

describe('DateInput component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <DateInput name="name" label="" change={() => null} maxDate="2010-05-05" />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
