import { FunctionComponent } from 'react'

import { PageKey } from 'utils/index'

export type TPage = {
  key: PageKey
  path: string
  component: FunctionComponent
  disableInitialLoadEnter?: boolean
  allowWithoutAuth?: boolean
  wide?: boolean
}

export type TQuestionStatsData = {
  no: number
  votes: number
  percentage: number
  chart: {
    x: string
    y: string
    label: string
  }
}[]
