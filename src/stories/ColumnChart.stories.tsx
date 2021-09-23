import React from 'react'
import { ComponentStory, ComponentMeta } from '@storybook/react'

import { ColumnChart } from 'client/components/index'

export default {
  title: 'Standalone/ColumnChart',
  component: ColumnChart,
  argTypes: {},
} as ComponentMeta<typeof ColumnChart>

const Template: ComponentStory<typeof ColumnChart> = args => <ColumnChart {...args} />

export const Default = Template.bind({})
Default.args = {}

export const Example1 = Template.bind({})
Example1.args = {
  totalVotes: 100,
  data: [
    {
      no: 1,
      votes: 30,
      percentage: 30,
      chart: {
        x: 'Option1',
        y: '30x',
        label: '30%',
      },
    },
    {
      no: 2,
      votes: 70,
      percentage: 70,
      chart: {
        x: 'Option2',
        y: '70x',
        label: '70%',
      },
    },
  ],
}

export const Example2 = Template.bind({})
Example2.args = {
  totalVotes: 100,
  data: [
    {
      no: 1,
      votes: 10,
      percentage: 10,
      chart: {
        x: 'Option1',
        y: '10x',
        label: '10%',
      },
    },
    {
      no: 2,
      votes: 20,
      percentage: 20,
      chart: {
        x: 'Option2',
        y: '20x',
        label: '20%',
      },
    },
    {
      no: 3,
      votes: 30,
      percentage: 30,
      chart: {
        x: 'Option3',
        y: '30x',
        label: '30%',
      },
    },
    {
      no: 4,
      votes: 40,
      percentage: 40,
      chart: {
        x: 'Option4',
        y: '40x',
        label: '40%',
      },
    },
  ],
}
