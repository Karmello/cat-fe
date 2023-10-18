import { Form } from 'client/semantic-imports'
import { AppParagraph } from 'client/ui-building-blocks'

import styles from './app-form-check-box.module.scss'

type AppFormCheckBoxProps = {
  currentValues: number[]
  options: { value: number; label: string }[]
  onChange: (newCurrentValues: number[]) => void
}

const AppFormCheckBox = (props: AppFormCheckBoxProps) => {
  const { currentValues = [], options = [], onChange } = props

  return (
    <>
      {options.map(({ value, label }) => {
        const handleChange = (e, data) => {
          const newValues = []
          if (data.checked) {
            newValues.push(...currentValues, value)
          } else {
            newValues.push(...currentValues.filter(v => v !== value))
          }
          onChange(newValues)
        }

        return (
          <Form.Checkbox
            key={value}
            label={
              <div className={styles.optionContainer}>
                <div>
                  <Form.Checkbox value={value} checked={currentValues.includes(value)} />
                </div>
                <AppParagraph text={label} />
              </div>
            }
            checked={currentValues.includes(value)}
            onChange={handleChange}
          />
        )
      })}
    </>
  )
}

export default AppFormCheckBox
