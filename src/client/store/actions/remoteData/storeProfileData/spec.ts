import { ActionName } from 'utils/index'
import { dbUserMock } from 'mocks/index'
import storeProfileData from './index'

describe('storeProfileData action', () => {
  //
  it('should return proper object', () => {
    expect(storeProfileData(dbUserMock)).toEqual({
      type: ActionName.StoreProfileData,
      payload: dbUserMock,
    })
  })
})
