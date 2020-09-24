import React from 'react'
import { shallow } from 'enzyme'

import ToolsSection from './index'

describe('ToolsSection component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <ToolsSection cropper={{ image: 'abc' }} setCropper={() => null} isLoading={false} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
