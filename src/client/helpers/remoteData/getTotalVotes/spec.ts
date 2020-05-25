import getTotalVotes from './index'
import { dbQuestionMock } from 'mocks/index'

describe('getTotalVotes helper', () => {
  it('should return proper number', () => {
    expect(getTotalVotes(dbQuestionMock)).toEqual(386)
  })
})
