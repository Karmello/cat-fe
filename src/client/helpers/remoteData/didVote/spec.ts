import didVote from './index'
import { dbQuestionMock } from 'mocks/index'

describe('didVote helper', () => {
  it('should return true', () => {
    expect(didVote(dbQuestionMock)).toBeTruthy()
  })
})
