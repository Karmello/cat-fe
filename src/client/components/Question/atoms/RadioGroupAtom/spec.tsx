import React from 'react'
import { shallow } from 'enzyme'
import values from 'lodash/values'

import RadioGroupAtom from './index'
import { newQuestionMock } from 'mocks/index'

describe('RadioGroupAtom component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <RadioGroupAtom items={values(newQuestionMock.answers).map(item => item.text)} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
