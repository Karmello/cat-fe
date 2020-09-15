import React from 'react'
import { shallow } from 'enzyme'

import UploadAvatarForm from './index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('UploadAvatarForm component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<UploadAvatarForm.WrappedComponent userId="1234" />)
    expect(wrapper).toMatchSnapshot()
  })
})
