import { ActionName } from 'utils/index'
import { dbUserMock } from 'mocks/index'
import storeUser from './index'

describe('storeUser action', () => {
  //
  it('should return proper object', () => {
    expect(storeUser(dbUserMock)).toEqual({
      type: ActionName.StoreUser,
      payload: dbUserMock,
    })
  })
})
