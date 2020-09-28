import React from 'react'
import { shallow } from 'enzyme'

import { AppSnackBarType } from 'utils/index'
import AppSnackBar from './index'

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: () => jest.fn(),
}))

describe('AppSnackBar component', () => {
  //
  it('should shallow render', () => {
    const wrapper = shallow(
      <AppSnackBar.WrappedComponent type={AppSnackBarType.Info} msg="message" />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should shallow render when all args null', () => {
    const wrapper = shallow(<AppSnackBar.WrappedComponent type={null} msg={null} />)
    expect(wrapper).toMatchSnapshot()
  })
})
