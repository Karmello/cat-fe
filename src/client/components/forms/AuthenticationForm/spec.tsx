import React from 'react'
import { shallow, mount } from 'enzyme'

import AuthenticationForm from './index'
import View from './View'

const onAuthSuccess = jest.fn()

jest.mock('client/http/index', () => ({
  authenticateUserRequest: values =>
    values ? Promise.resolve('data') : Promise.reject({ response: { data: 'error' } }),
}))

describe('AuthenticationForm component', () => {
  //
  let basicWrapper

  beforeAll(() => {
    basicWrapper = shallow(<AuthenticationForm onAuthSuccess={onAuthSuccess} />)
  })

  beforeEach(() => jest.clearAllMocks())

  it('should mount', () => {
    const wrapper = mount(<AuthenticationForm onAuthSuccess={onAuthSuccess} />)
    expect(onAuthSuccess).not.toHaveBeenCalled()
    expect(wrapper).toMatchSnapshot()
  })

  it('should mount View component', () => {
    const props = basicWrapper.find(View).props()
    const wrapper = mount(<View {...props} authFormAsyncErrMsg="error" />)
    expect(wrapper).toMatchSnapshot()
  })

  it('should run onSubmit method', done => {
    const onSubmit = basicWrapper.find(View).prop('onSubmit')
    onSubmit({ username: 'username', password: 'password' }).then(res => {
      expect(onAuthSuccess).toHaveBeenCalledTimes(1)
      expect(onAuthSuccess).toHaveBeenLastCalledWith('data')
      done()
    })
  })

  it('should run onSubmit method', done => {
    const onSubmit = basicWrapper.find(View).prop('onSubmit')
    onSubmit().then(err => {
      expect(onAuthSuccess).not.toHaveBeenCalled()
      done()
    })
  })
})
