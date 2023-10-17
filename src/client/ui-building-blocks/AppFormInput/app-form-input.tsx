import { useState } from 'react'
import { UseFormRegisterReturn } from 'react-hook-form'

import AppIcon from '../AppIcon/app-icon'

import styles from './app-form-input.module.scss'

type AppFormInputProps = {
  id?: string
  type?: 'text' | 'password'
  register: UseFormRegisterReturn
  placeholder?: string
  maxLength?: number
  autoComplete?: string
  spellCheck?: boolean
}

const AppFormInput = (props: AppFormInputProps) => {
  const { register, ...config } = props

  const [displayPassword, toggleDisplayPassword] = useState<boolean>(false)

  const onToggleIcon = () => {
    toggleDisplayPassword(!displayPassword)
  }

  const isPassword = props.type === 'password'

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
}

export default AppFormInput
