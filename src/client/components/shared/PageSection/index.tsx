import React, { ReactChild } from 'react'
import { Segment, Divider } from 'semantic-ui-react'

import { TBrowseQuestionsFormValues, TRemoteData, PageKey, FormName } from 'utils/index'

import SectionHeader from './SectionHeader/index'

type TProps = {
  name: PageKey | FormName
  children: ReactChild | ReactChild[]
  noTopSpacing?: boolean
  browseQuestionsForm?: TBrowseQuestionsFormValues
  remoteData?: TRemoteData
  onRemoveUsername?: () => void
}

export default (props: TProps) => (
  <>
    <SectionHeader {...props} />
    <Segment attached="bottom">
      {!props.noTopSpacing && <Divider hidden />}
      {props.children}
      <Divider hidden />
    </Segment>
  </>
)
