import React from 'react'
import { ComponentStory, ComponentMeta } from '@storybook/react'

import { ContextMenu } from 'client/components/index'

export default {
  title: 'Standalone/ContextMenu',
  component: ContextMenu,
} as ComponentMeta<typeof ContextMenu>

const Template: ComponentStory<typeof ContextMenu> = args => <ContextMenu {...args} />

export const Default = Template.bind({})
Default.args = {}

export const Example1 = Template.bind({})
Example1.args = {
  label: 'Click me',
  items: [
    {
      label: 'Item 1',
      icon: { name: 'user', color: 'blue' },
      onClick: () => console.log('Item 1 clicked !'),
    },
    {
      label: 'Item 2',
      icon: { name: 'lock', color: 'violet' },
      onClick: () => console.log('Item 2 clicked !'),
    },
    {
      label: 'Item 3',
      icon: { name: 'check', color: 'green' },
      onClick: () => console.log('Item 3 clicked !'),
    },
  ],
}
