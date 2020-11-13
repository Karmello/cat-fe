import React from 'react'
import { shallow } from 'enzyme'

import { dbUserMock, dbQuestionMock } from 'mocks/index'
import SettingsPage from './index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

const remoteData = {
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
}

describe('SettingsPage component', () => {
  //
  it('should shallow render when no user', () => {
    const wrapper = shallow(<SettingsPage.WrappedComponent remoteData={remoteData} />)
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render when user data provided', () => {
    const wrapper = shallow(
      <SettingsPage.WrappedComponent
        remoteData={{
          user: dbUserMock,
          ...remoteData,
        }}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
