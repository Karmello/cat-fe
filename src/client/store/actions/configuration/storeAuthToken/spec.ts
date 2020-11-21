import { ActionName } from 'utils/index'
import storeAuthToken from './index'

describe('storeAuthToken action', () => {
  //
  it('should return proper object', () => {
    expect(storeAuthToken('1234')).toEqual({
      type: ActionName.StoreAuthToken,
      payload: '1234',
    })
  })
})
