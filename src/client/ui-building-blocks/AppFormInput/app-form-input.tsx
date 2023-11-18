import { ChangeEvent, useState } from 'react'
import classNames from 'classnames'

import { Form } from 'client/semantic-imports'

import AppIcon from '../AppIcon/app-icon'
import styles from './app-form-input.module.scss'
import AppParagraph from '../AppParagraph/app-paragraph'
import { InputOnChangeData } from 'semantic-ui-react'

type AppFormInputProps = {
  id?: string
  type?: 'text' | 'password'
  placeholder?: string
  maxLength?: number
  autoComplete?: string
  spellCheck?: boolean
  label: string
  disabled?: boolean
  error?: string
  errorTooltip?: boolean
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>, data: InputOnChangeData) => void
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
    disabled = false,
    error = '',
    errorTooltip = false,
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
        'appFormInput'
      )}
    >
      <Form.Input
        id={id}
        type={type === 'password' && displayPassword ? 'text' : type}
        placeholder={placeholder}
        maxLength={maxLength}
        autoComplete={autoComplete}
        spellCheck={spellCheck}
        disabled={disabled}
        label={<AppParagraph text={label} size="small" marginBottom="xxsmall" />}
        error={
          errorTooltip
            ? error
              ? { content: error, pointing: 'below' }
              : null
            : Boolean(error)
        }
        value={value}
        onChange={onChange}
      />
      <div className={styles.iconContainer}>
        {isPassword && !isClearable && (
          <AppIcon
            name={displayPassword ? 'displayPassword' : 'hidePassword'}
            onClick={handlePasswordVisibilityToggle}
            disabled={disabled}
            pointer
            circular
          />
        )}
        {!isPassword && isClearable && value && (
          <AppIcon
            name="close"
            onClick={onClearText}
            disabled={disabled}
            pointer
            circular
          />
        )}
      </div>
    </div>
  )
}

export default AppFormInput
