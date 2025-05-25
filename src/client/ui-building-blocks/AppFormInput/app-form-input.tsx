import { ChangeEvent, useState } from 'react'
import classNames from 'classnames'

import styles from './app-form-input.module.scss'

import './app-form-input.scss'

type AppFormInputProps = {
  id?: string
  type?: 'text' | 'password'
  placeholder?: string
  maxLength?: number
  autoComplete?: string
  spellCheck?: boolean
  label: string
  info?: string
  disabled?: boolean
  error?: string
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>, data) => void
  onClearText?: () => void
}

const AppFormInput = (props: AppFormInputProps) => {
  const [displayPassword, toggleDisplayPassword] = useState<boolean>(false)

  const {
    id,
    type = 'text',
    placeholder = '',
    maxLength,
    autoComplete = 'off',
    spellCheck = false,
    label = '',
    info = '',
    disabled = false,
    error = '',
    value,
    onChange,
    onClearText,
  } = props

  const isPassword = type === 'password'
  const isClearable = Boolean(onClearText)

  const handlePasswordVisibilityToggle = () => {
    toggleDisplayPassword(!displayPassword)
  }

  const hasIcon = isPassword || isClearable

  return (
    <div
      className={classNames(
        styles.appFormInput,
        hasIcon && styles.hasIcon,
        error && 'error',
        'appFormInput'
      )}
    >
      dupa
    </div>
  )
}

export default AppFormInput
