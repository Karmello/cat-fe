import { SubmitHandler } from 'redux-form'

export type TAtomProps = {
  label?: string | string[]
  input?: {
    value: any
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
  pristine: boolean
  submitting: boolean
  reset: () => void
  handleSubmit: SubmitHandler
  change?: (field: string, value: any) => void
}
