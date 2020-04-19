import React from 'react'
import { FormControl } from '@material-ui/core'
import values from 'lodash/values'

import { T_QuestionModel } from 'utils/index'
import { renderCheckbox, renderRadioGroup } from './../helpers/index'

type T_Props = {
  inputData: T_QuestionModel
}

const DrySelectableAnswers = ({ inputData }: T_Props) => {
  if (inputData.options.multipleChoice) {
    return (
      <FormControl>
        {values(inputData.answers).map((v, i) => (
          <div key={i}>{renderCheckbox({ label: v, input: { value: '' } })}</div>
        ))}
      </FormControl>
    )
  } else {
    return renderRadioGroup({ items: inputData.answers })
  }
}

export default DrySelectableAnswers
