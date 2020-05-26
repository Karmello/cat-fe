import { ActionName } from 'utils/index'
import httpRequest from './index'

describe('httpRequest action', () => {
  //
  it('should return proper object', () => {
    expect(httpRequest({ data: 100 })).toEqual({
      type: ActionName.HttpRequest,
      payload: { data: 100 },
    })
  })
})
