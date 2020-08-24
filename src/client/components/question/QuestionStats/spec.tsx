import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import QuestionStats from './index'

describe('QuestionStats component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionStats
        inputData={dbQuestionMock}
        closeAppModal={() => null}
        hideAppLoader={() => null}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
