import React from 'react'
import { mount } from 'enzyme'

import BucketImgLoader from './index'
import { Imgs } from 'client/helpers/index'

const readFromBucket = jest.fn(() => Promise.resolve({ data: 'data' }))
const createObjectURL = jest.fn(() => 'blob://file.png')

jest.mock('client/http/index', () => ({
  readFromBucket: () => readFromBucket(),
}))

describe('BucketImgLoader component', () => {
  //
  let onClick

  beforeAll(() => {
    onClick = jest.fn()
    URL.createObjectURL = createObjectURL
  })

  beforeEach(() => jest.clearAllMocks())

  it('should run no src scenario', () => {
    const wrapper = mount(<BucketImgLoader src="" />)
    expect(wrapper).toMatchSnapshot()
  })

  it('should run fetch image scenario', done => {
    const wrapper = mount(<BucketImgLoader src="http://file.png" onClick={onClick} />)
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      expect(readFromBucket).toHaveBeenCalledTimes(1)
      expect(createObjectURL).toHaveBeenCalledTimes(1)
      done()
    }, 1000)
  })

  it('should run no fetch image scenario', done => {
    Imgs.set('http://file.png', 'blob://file.png')
    const wrapper = mount(<BucketImgLoader src="http://file.png" onClick={onClick} />)
    setTimeout(() => {
      expect(wrapper).toMatchSnapshot()
      expect(readFromBucket).not.toHaveBeenCalled()
      expect(createObjectURL).not.toHaveBeenCalled()
      done()
    }, 1000)
  })
})
