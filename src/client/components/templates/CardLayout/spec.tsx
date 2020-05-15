import React from 'react'
import { shallow } from 'enzyme'

import Layout from './index'

describe('Layout component', () => {
  it('should shallow render', () => {
    const wrapper = shallow(
      <Layout title="title" subheader="subheader">
        <div>
          <div></div>
          <div></div>
        </div>
        <div></div>
      </Layout>
    )
    expect(wrapper).toMatchSnapshot()
  })
})
