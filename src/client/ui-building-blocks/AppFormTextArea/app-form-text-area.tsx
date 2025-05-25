import { ChangeEvent } from 'react'
import classNames from 'classnames'

import styles from './app-form-text-area.module.scss'

type AppFormTextAreaProps = {
  id?: string
  placeholder?: string
  rows?: number
  resizable?: boolean
  maxLength?: number
  autoComplete?: string
  spellCheck?: boolean
  label: string
  disabled?: boolean
  error?: string
  value: string
  onChange: (e: ChangeEvent<HTMLTextAreaElement>, data) => void
}

const AppFormTextArea = (props: AppFormTextAreaProps) => {
  const {
    id,
    placeholder = '',
    rows = 5,
    resizable = false,
    maxLength,
    autoComplete = 'off',
    spellCheck = false,
    label = '',
    disabled = false,
    error = '',
    value,
    onChange,
  } = props

  return (
    <div
      className={classNames(
        styles.appFormTextArea,
        error && 'error',
        resizable && styles['resizable']
      )}
    >
      null
    </div>
  )
}

export default AppFormTextArea
