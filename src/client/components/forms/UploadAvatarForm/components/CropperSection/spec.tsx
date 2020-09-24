import React from 'react'
import { shallow } from 'enzyme'

import CropperSection from './index'

describe('CropperSection component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <CropperSection
        cropper={{ image: 'abc' }}
        setCropper={() => null}
        setCroppedAreaPixels={() => null}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
