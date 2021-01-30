import { ActionName } from 'utils/index'
import { dbUserMock } from 'mocks/index'
import storeProfileUser from './index'

describe('storeProfileUser action', () => {
  //
  it('should return proper object', () => {
    expect(storeProfileUser(dbUserMock)).toEqual({
      type: ActionName.StoreProfileUser,
      payload: dbUserMock,
    })
  })
})
