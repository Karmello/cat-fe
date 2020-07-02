import React from 'react'
import { shallow } from 'enzyme'

import Pagination from './index'

describe('Pagination component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <Pagination numOfPages={5} currentPageNum={1} onPageChange={() => null} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
