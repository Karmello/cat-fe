import React from 'react'
import { shallow } from 'enzyme'

import App from './index'

describe('App component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<App />)
    expect(wrapper).toMatchSnapshot()
  })
})
