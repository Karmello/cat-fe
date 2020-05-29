import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import ColumnChart from './index'

describe('ColumnChart component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<ColumnChart inputData={dbQuestionMock} totalVotes={100} />)
    expect(wrapper).toMatchSnapshot()
  })
})
