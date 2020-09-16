import React from 'react'
import { render } from 'enzyme'

import AuthenticationForm from './index'

describe('AuthenticationForm component', () => {
  //
  it('should render', () => {
    const wrapper = render(<AuthenticationForm onAuthSuccess={() => null} />)
    expect(wrapper).toMatchSnapshot()
  })
})
