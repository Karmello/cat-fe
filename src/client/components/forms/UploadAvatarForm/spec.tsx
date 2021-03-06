import React from 'react'
import { mount, shallow } from 'enzyme'

import UploadAvatarForm from './index'
import View from './View'

const dispatch = jest.fn()
const setState = jest.fn()
const getUserAvatarUrl = jest.fn(userId => '/?_id=' + userId)
const base64ToFile = jest.fn()
const imgsRemove = jest.fn(url => null)
const uploadToBucket = jest.fn(() => Promise.resolve())

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: state => [state, setState],
}))

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => dispatch,
}))

jest.mock('client/helpers/index', () => ({
  getUserAvatarUrl: userId => getUserAvatarUrl(userId),
  base64ToFile: () => base64ToFile(),
  Imgs: {
    remove: url => imgsRemove(url),
  },
}))

jest.mock('client/http/index', () => ({
  uploadToBucket: () => uploadToBucket(),
}))

jest.mock('./helpers/index', () => ({
  getCroppedImg: () => Promise.resolve(),
}))

describe('UploadAvatarForm component', () => {
  //
  let basicWrapper
  let input
  const e = { target: { files: [new File([new Blob()], 'file.png')] } }
  const createObjectURL = jest.fn()

  beforeAll(() => {
    input = document.createElement('input')
    input.onclick = jest.fn()
    document.getElementById = () => input
    URL.createObjectURL = createObjectURL
  })

  beforeEach(() => jest.clearAllMocks())

  it('should match snapshot', () => {
    basicWrapper = mount(<UploadAvatarForm.WrappedComponent userId="1234" />)
    expect(basicWrapper).toMatchSnapshot()
  })

  it('should run onBrowseClick method', () => {
    const onBrowseClick = basicWrapper.find(View).prop('onBrowseClick')
    onBrowseClick()
    expect(input.onclick).toHaveBeenCalledTimes(1)
  })

  it('should run onChoose method and show wrong type message', () => {
    const onChoose = basicWrapper.find(View).prop('onChoose')
    onChoose(e)
    expect(dispatch).toHaveBeenCalledTimes(1)
  })

  it('should run onChoose method', done => {
    const onChoose = basicWrapper.find(View).prop('onChoose')
    input.value = '.png'
    onChoose(e)
    setTimeout(() => {
      expect(setState).toHaveBeenCalledTimes(3)
      done()
    }, 2000)
  })

  it('should run onChoose when no file chosen', done => {
    const onChoose = basicWrapper.find(View).prop('onChoose')
    input.value = '.png'
    e.target.files = []
    onChoose(e)
    setTimeout(() => {
      expect(setState).toHaveBeenCalledTimes(1)
      done()
    }, 2000)
  })

  it('should run onUploadClick method', done => {
    const onUploadClick = basicWrapper.find(View).prop('onUploadClick')
    onUploadClick()
    setTimeout(() => {
      expect(dispatch).toHaveBeenCalledTimes(3)
      expect(getUserAvatarUrl).toHaveBeenCalledWith('1234')
      expect(getUserAvatarUrl).toReturnWith('/?_id=1234')
      expect(base64ToFile).toHaveBeenCalledTimes(2)
      expect(createObjectURL).toHaveBeenCalledTimes(1)
      expect(imgsRemove).toHaveBeenCalledWith('/?_id=1234')
      expect(setState).toHaveBeenCalledTimes(1)
      expect(input.value).toEqual('')
      done()
    }, 2000)
  })

  it('should run onUploadClick method', done => {
    const onUploadClick = basicWrapper.find(View).prop('onUploadClick')
    uploadToBucket.mockImplementationOnce(() => Promise.reject())
    onUploadClick()
    setTimeout(() => {
      expect(dispatch).toHaveBeenCalledTimes(3)
      expect(getUserAvatarUrl).toHaveBeenCalledWith('1234')
      expect(getUserAvatarUrl).toReturnWith('/?_id=1234')
      expect(base64ToFile).toHaveBeenCalledTimes(2)
      expect(createObjectURL).toHaveBeenCalledTimes(1)
      expect(input.value).toEqual('')
      done()
    }, 2000)
  })

  it('should shallow render View when isLoading is true and match snapshot', () => {
    const wrapper = shallow(
      <View
        cropper={{}}
        setCropper={() => null}
        setCroppedAreaPixels={() => null}
        isLoading={true}
        onChoose={() => null}
        onOpenClick={() => null}
        onUploadClick={() => null}
        onClearClick={() => null}
        onResetClick={() => null}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
