import React from 'react'
import { shallow } from 'enzyme'

import ErrorPage from './index'

describe('ErrorPage component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<ErrorPage />)
    expect(wrapper).toMatchSnapshot()
  })
})
