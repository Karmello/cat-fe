import React from 'react'
import { shallow, mount } from 'enzyme'

import UpdatePasswordForm from './index'
import View from './View'

jest.mock('client/http/index', () => ({
  updatePasswordRequest: () => Promise.resolve(),
}))

describe('UpdatePasswordForm component', () => {
  //
  let shallowWrapper
  const resetForm = jest.fn()
  const dispatch = jest.fn()

  beforeAll(() => {
    shallowWrapper = shallow(<UpdatePasswordForm dispatch={dispatch} />)
  })

  beforeEach(() => jest.clearAllMocks())

  it('should match snapshot', () => {
    expect(shallowWrapper).toMatchSnapshot()
  })

  it('should run onSubmit method', done => {
    const onSubmit = shallowWrapper.find(View).prop('onSubmit')
    onSubmit(
      { currentPassword: 'currentPassword', newPassword: 'newPassword' },
      { resetForm }
    ).then(() => {
      expect(resetForm).toHaveBeenCalledTimes(1)
      expect(dispatch).toHaveBeenCalledTimes(1)
      done()
    })
  })

  it('should mount View component', () => {
    const props = shallowWrapper.props()
    const wrapper = mount(<View {...props} />)
    expect(wrapper).toMatchSnapshot()
  })
})
