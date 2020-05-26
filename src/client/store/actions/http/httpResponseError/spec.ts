import { ActionName } from 'utils/index'
import httpResponseError from './index'

describe('httpResponseError action', () => {
  //
  it('should return proper object', () => {
    expect(httpResponseError({ data: 100 })).toEqual({
      type: ActionName.HttpResponseError,
      payload: { data: 100 },
    })
  })
})
