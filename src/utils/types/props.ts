import { SubmitHandler } from 'redux-form'

export type TAtomProps = {
  label?: string | string[]
  input?: {
    value: any
    onChange?: any
  }
  meta?: {
    touched: boolean
    invalid: boolean
    error: string
  }
  items?: string[]
  disabled?: boolean
}

export type TFormProps = {
  handleSubmit: SubmitHandler
  initialize: (initialValues: {}) => void
  change?: (field: string, value: any) => void
}
