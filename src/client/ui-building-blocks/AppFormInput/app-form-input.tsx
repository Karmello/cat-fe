import { useCallback, useState } from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'

import { Form } from 'client/semantic-imports'

import AppIcon from '../AppIcon/app-icon'
import styles from './app-form-input.module.scss'
import AppParagraph from '../AppParagraph/app-paragraph'
import AppDivider from '../AppDivider/app-divider'

type AppFormInputProps = {
  register: UseFormRegisterReturn
  label: string
  disabled?: boolean
  error?: string
  errorTooltip?: boolean
  // input native props
  id?: string
  type?: 'text' | 'password'
  placeholder?: string
  maxLength?: number
  autoComplete?: string
  spellCheck?: boolean
}

const AppFormInput = (props: AppFormInputProps) => {
  const [displayPassword, toggleDisplayPassword] = useState<boolean>(false)

  const {
    register,
    label,
    disabled = false,
    error = '',
    errorTooltip = false,
    ...config
  } = props
  const isPassword = props.type === 'password'

  const onToggleIcon = useCallback(() => {
    toggleDisplayPassword(!displayPassword)
  }, [displayPassword])

  const control = useCallback(() => {
    return (
      <div className={styles.appFormInput}>
        <input
          {...register}
          {...config}
          type={isPassword && displayPassword ? 'text' : props.type}
        />
        {isPassword && (
          <AppIcon
            name={displayPassword ? 'displayPassword' : 'hidePassword'}
            onClick={onToggleIcon}
          />
        )}
      </div>
    )
  }, [register, displayPassword, isPassword, config, props.type, onToggleIcon])

  return (
    <Form.Input
      control={control}
      label={
        <>
          <AppParagraph text={label} size="small" />
          <AppDivider size="extra_small" />
        </>
      }
      disabled={disabled}
      error={
        errorTooltip
          ? error
            ? { content: error, pointing: 'below' }
            : null
          : Boolean(error)
      }
    />
  )
}

export default AppFormInput
