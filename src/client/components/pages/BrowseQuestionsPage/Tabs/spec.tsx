import React from 'react'
import { shallow } from 'enzyme'

import Tabs from './index'

describe('Tabs component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <Tabs loggedIn={true} currentTabNum={1} onChange={() => null}>
        <div></div>
        <div></div>
      </Tabs>
    )
    expect(wrapper).toMatchSnapshot()
  })
})
