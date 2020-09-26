import React from 'react'
import { mount } from 'enzyme'

import SaveUserForm from './index'
import View from './View'

jest.mock('client/http/index', () => ({
  saveUserRequest: () => Promise.resolve(),
}))

describe('SaveUserForm component', () => {
  //
  beforeAll(() => jest.clearAllMocks())

  const dispatch = jest.fn()
  const onAuthSuccess = jest.fn()

  const values = {
    email: 'email@email.com',
    username: 'username',
    dateOfBirth: '05-05-1990',
    country: 'PL',
  }

  it('should run onSubmit method', () => {
    const wrapper = mount(<SaveUserForm dispatch={dispatch} />)
    const onSubmit = wrapper.find(View).prop('onSubmit')
    onSubmit(values).then(() => {
      expect(wrapper).toMatchSnapshot()
      expect(dispatch).toHaveBeenCalledTimes(1)
    })
  })

  it('should run onSubmit method when isNew is true', () => {
    const wrapper = mount(
      <SaveUserForm dispatch={dispatch} isNew={true} onAuthSuccess={onAuthSuccess} />
    )
    const onSubmit = wrapper.find(View).prop('onSubmit')
    onSubmit(values).then(() => {
      expect(wrapper).toMatchSnapshot()
      expect(onAuthSuccess).toHaveBeenCalledTimes(1)
    })
  })
})
