import { ChangeEvent } from 'react'
import { DropdownProps } from 'semantic-ui-react'

import { Form } from 'client/semantic-imports'

import styles from './app-form-select.module.scss'

type AppFormSelectProps = {
  label: string
  value: string
  options: { value: string; text: string }[]
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

const AppFormSelect = (props: AppFormSelectProps) => {
  const { label, value, options, onChange } = props

  return (
    <Form.Dropdown
      className={styles.appFormSelect}
      label={label}
      value={value}
      options={options}
      onChange={(e: ChangeEvent<HTMLInputElement>, data: DropdownProps) => {
        if (e) {
          e.target.value = String(data.value)
          onChange(e)
        }
      }}
      selection
    />
  )
}

export default AppFormSelect
