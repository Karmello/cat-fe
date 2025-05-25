import { ChangeEvent } from 'react'

import styles from './app-form-radio.module.scss'

type AppFormRadioProps = {
  label: string
  options: { value: string; label: string }[]
  currentValue: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
  error?: string
}

const AppFormRadio = (props: AppFormRadioProps) => {
  const {
    label,
    options = [],
    currentValue,
    onChange,
    disabled = false,
    error = '',
  } = props

  const handleChange = (e: ChangeEvent<HTMLInputElement>, data) => {
    if (e) {
      e.target.value = String(data.value)
      onChange(e)
    }
  }

  return <div className="appFormRadio">null</div>
}

export default AppFormRadio
