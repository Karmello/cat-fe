import React from 'react'
import { render } from 'enzyme'

import SaveUserForm from './index'

describe('SaveUserForm component', () => {
  //
  it('should render', () => {
    const wrapper = render(<SaveUserForm />)
    expect(wrapper).toMatchSnapshot()
  })
})
