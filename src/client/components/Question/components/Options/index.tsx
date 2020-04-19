import React from 'react'
import { Field } from 'redux-form'

import { SwitchAtom } from './../../atoms/index'

import dict from './../../dictionary'

const Options = () => (
  <Field
    name="options.multipleChoice"
    component={SwitchAtom}
    label={[dict.options.choiceMode.single, dict.options.choiceMode.multiple]}
  ></Field>
)

export default Options
