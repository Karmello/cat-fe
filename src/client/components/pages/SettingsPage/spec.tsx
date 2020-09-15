import React from 'react'
import { shallow } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import SettingsPage from './index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('SettingsPage component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <SettingsPage.WrappedComponent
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
