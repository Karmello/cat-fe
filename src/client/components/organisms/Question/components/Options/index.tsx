import React from 'react'
import { Field } from 'redux-form'

import { Switch } from 'client/components/atoms/index'

import dict from './../../dictionary'

const Options = () => (
  <Field
    name="options.multipleChoice"
    component={Switch}
    label={[dict.options.choiceMode.single, dict.options.choiceMode.multiple]}
  ></Field>
)

export default Options
