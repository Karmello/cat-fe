import React from 'react'
import { render } from 'enzyme'

import UploadAvatarForm from './index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('UploadAvatarForm component', () => {
  //
  it('should render', () => {
    const wrapper = render(<UploadAvatarForm.WrappedComponent userId="1234" />)
    expect(wrapper).toMatchSnapshot()
  })
})
