import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import Table from './index'

describe('Table component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<Table data={[dbQuestionMock]} onItemClick={() => null} />)
    expect(wrapper).toMatchSnapshot()
  })
})
