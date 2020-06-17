import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import Item from './index'

describe('Item component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <Item index={0} selected={false} data={dbQuestionMock} onClick={() => null} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
