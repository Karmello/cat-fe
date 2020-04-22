import { SubmitHandler } from 'redux-form'

export type T_AtomProps = {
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
}

export type T_FormProps = {
  pristine: boolean
  submitting: boolean
  reset: () => void
  handleSubmit: SubmitHandler
}
