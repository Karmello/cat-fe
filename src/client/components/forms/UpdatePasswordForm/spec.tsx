import React from 'react'
import { render } from 'enzyme'

import UpdatePasswordForm from './index'

describe('UpdatePasswordForm component', () => {
  //
  it('should render', () => {
    const wrapper = render(<UpdatePasswordForm dispatch={jest.fn()} />)
    expect(wrapper).toMatchSnapshot()
  })
})
