import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Form } from 'client/semantic-imports'

import styles from '../new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const MinNumOfOptionsSelect = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, watch } = form

  const exactNumOfSelectableOptions = watch('exactNumOfSelectableOptions')
  const maxNumOfSelectableOptions = watch('numOfSelectableOptions.max')

  const options = Array.from({ length: maxNumOfSelectableOptions - 1 }).map((v, i) => {
    return {
      value: i + 1,
      text: i + 1,
    }
  })

  return (
    <Segment
      key={4}
      basic
      className={styles.segment}
      disabled={exactNumOfSelectableOptions}
    >
      <Controller
        control={control}
        name="numOfSelectableOptions.min"
        render={({ field: { value: min, onChange } }) => {
          return (
            <div className={styles.ctrlContStyle}>
              <label className={styles.labelStyle}>
                {t('createQuestionPage.fields.minNumOfVotes')}
              </label>
              <Form.Dropdown
                button
                compact
                options={options}
                value={min}
                onChange={(e, { value }) => {
                  onChange({ target: { value: Number(value) } })
                }}
                disabled={exactNumOfSelectableOptions}
                className={styles.dropdown}
              />
            </div>
          )
        }}
      />
    </Segment>
  )
}

export default MinNumOfOptionsSelect
