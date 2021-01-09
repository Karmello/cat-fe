import React from 'react'
import { Segment, Divider, Placeholder } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { QuestionHeader, QuestionContent } from 'client/components/index'

type TProps = {
  inputData: IQuestion
}

export default (props: TProps) => {
  //
  if (!props.inputData) {
    return (
      <Placeholder fluid style={{ height: '615px' }}>
        <Placeholder.Image rectangular />
      </Placeholder>
    )
  } else {
    return (
      <Segment raised>
        <QuestionHeader inputData={props.inputData} />
        <Divider />
        <QuestionContent inputData={props.inputData} />
      </Segment>
    )
  }
}
