import React from 'react'
import { shallow } from 'enzyme'

import RadioGroupAtom from './index'
import { newQuestionMock } from 'mocks/index'

describe('RadioGroupAtom component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(<RadioGroupAtom items={newQuestionMock.answers} />)
    expect(wrapper).toMatchSnapshot()
  })
})
