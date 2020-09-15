import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import BrowseQuestionsPage from './index'

describe('BrowseQuestionsPage component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <BrowseQuestionsPage.WrappedComponent
        dispatch={jest.fn()}
        remoteData={{
          questions: {
            count: 1,
            data: [dbQuestionMock],
          },
          stats: {
            count: {
              users: 5,
              questions: 30,
              answers: 100,
            },
          },
        }}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
