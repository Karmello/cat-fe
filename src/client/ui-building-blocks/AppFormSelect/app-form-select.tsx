import { ChangeEvent } from 'react'
import { DropdownProps } from 'semantic-ui-react'

import { Form } from 'client/semantic-imports'

import AppParagraph from '../AppParagraph/app-paragraph'
import AppDivider from '../AppDivider/app-divider'

import styles from './app-form-select.module.scss'
import './app-form-select.scss'

type AppFormSelectProps = {
  label: string
  value: string
  options: { value: string; text: string }[]
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

const AppFormSelect = (props: AppFormSelectProps) => {
  const { label, value, options, onChange } = props

  return (
    <div className="appFormSelect">
      <Form.Dropdown
        className={styles.appFormSelect}
        label={
          <>
            <AppParagraph text={label} size="small" />
            <AppDivider size="extra_small" />
          </>
        }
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
    </div>
  )
}

export default AppFormSelect
