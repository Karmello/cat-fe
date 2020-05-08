import React from 'react'
import { shallow } from 'enzyme'
import values from 'lodash/values'

import RadioGroup from './index'
import { newQuestionMock } from 'mocks/index'

describe('RadioGroup component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <RadioGroup items={values(newQuestionMock.answers).map(item => item.text)} />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
