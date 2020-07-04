import React from 'react'
import { shallow } from 'enzyme'

import IconParagraph from './index'

describe('IconParagraph component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<IconParagraph text="text" />)
    expect(wrapper).toMatchSnapshot()
  })
})
