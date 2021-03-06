import React from 'react'
import { mount } from 'enzyme'

import { dbQuestionMock } from 'mocks/index'
import { getTotalVotes } from 'client/helpers'
import ColumnChart from './index'

describe('ColumnChart component', () => {
  //
  it('should match snapshot', () => {
    const wrapper = mount(
      <ColumnChart
        data={[
          {
            no: 1,
            votes: 23,
            percentage: 5,
            chart: {
              x: '5',
              y: '10',
              label: 'label',
            },
          },
        ]}
        totalVotes={getTotalVotes(dbQuestionMock)}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })

  it('should match snapshot', () => {
    const wrapper = mount(
      <ColumnChart
        data={[
          {
            no: 1,
            votes: 23,
            percentage: 5,
            chart: {
              x: '5',
              y: '10',
              label: 'label',
            },
          },
        ]}
        totalVotes={getTotalVotes(dbQuestionMock)}
      />
    )
    expect(wrapper).toMatchSnapshot()
  })
})
