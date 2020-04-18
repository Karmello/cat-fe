import React from 'react'
import { shallow } from 'enzyme'

import App from './index'
import theme from 'client/render/theme'

describe('App component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(<App theme={theme} />)
    expect(wrapper).toMatchSnapshot()
  })
})
