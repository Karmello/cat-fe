import React from 'react'
import { shallow } from 'enzyme'

import { dbUserMock } from 'mocks/users'
import { TRemoteData } from 'utils/index'
import NoAccessModal from './index'

describe('NoAccessModal component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <NoAccessModal
        isOpen={false}
        doClose={() => null}
        remoteData={
          {
            user: dbUserMock,
          } as TRemoteData
        }
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
