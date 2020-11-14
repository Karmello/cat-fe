import React from 'react'
import { mount, shallow } from 'enzyme'
import Cropper from 'react-easy-crop'

import CropperSection from './index'
import cropperDefaults from 'client/components/forms/UploadAvatarForm/defaults'

describe('CropperSection component', () => {
  //
  let cropper
  let setCropper
  let setCroppedAreaPixels
  let basicWrapper

  beforeAll(() => {
    cropper = { ...cropperDefaults, image: 'data' }
    setCropper = jest.fn()
    setCroppedAreaPixels = jest.fn()
    basicWrapper = mount(
      <CropperSection
        cropper={cropper}
        setCropper={setCropper}
        setCroppedAreaPixels={setCroppedAreaPixels}
      />
    )
  })

  beforeEach(() => jest.clearAllMocks())

  it('should match snapshot', () => {
    expect(basicWrapper).toMatchSnapshot()
  })

  it('should run onCropChange method', () => {
    const onCropChange = basicWrapper.find(Cropper).prop('onCropChange')
    onCropChange({ x: 5, y: 5 })
    expect(setCropper).toHaveBeenCalledWith({
      ...cropper,
      crop: { x: 5, y: 5 },
    })
  })

  it('should run onCropComplete  method', () => {
    const onCropComplete = basicWrapper.find(Cropper).prop('onCropComplete')
    onCropComplete(undefined, { x: 100, y: 100 })
    expect(setCroppedAreaPixels).toHaveBeenCalledWith({ x: 100, y: 100 })
  })

  it('should shallow render when no cropper image', () => {
    const wrapper = shallow(
      <CropperSection
        cropper={cropperDefaults}
        setCropper={setCropper}
        setCroppedAreaPixels={setCroppedAreaPixels}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
