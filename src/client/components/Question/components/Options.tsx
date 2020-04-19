import React from 'react'
import { Field } from 'redux-form'

import { renderSwitch } from './../helpers/index'

import dict from './../dictionary'

const Options = () => (
  <Field
    name="options.multipleChoice"
    component={renderSwitch}
    label={[dict.options.choiceMode.single, dict.options.choiceMode.multiple]}
  ></Field>
)

export default Options
