import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import QuestionStatsView from './index'

describe('QuestionStatsView component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <QuestionStatsView
        inputData={dbQuestionMock}
        closeAppModal={() => null}
        hideAppLoader={() => null}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
