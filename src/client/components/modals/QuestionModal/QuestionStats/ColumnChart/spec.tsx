import React from 'react'
import { mount } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import { getTotalVotes } from 'client/helpers'
import ColumnChart from './index'

describe('ColumnChart component', () => {
  //
  it('should match snapshot', () => {
    const wrapper = mount(
      <ColumnChart inputData={dbQuestionMock} totalVotes={getTotalVotes(dbQuestionMock)} />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should match snapshot', () => {
    const wrapper = mount(
      <ColumnChart
        inputData={{
          ...dbQuestionMock,
          answers: [{ text: 'Water', votesInfo: { length: 0, didVote: false }, votes: [] }],
        }}
        totalVotes={getTotalVotes(dbQuestionMock)}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
