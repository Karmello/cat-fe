import { useMemo } from 'react'
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { MAX_NUM_OF_QUESTION_OPTIONS } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Form } from 'client/semantic-imports'

import styles from '../new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const MIN_NUM_OF_QUESTION_OPTIONS = 1

const SelectableOptionsSelect = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control } = form

  const options = useMemo(() => {
    return Array.from({
      length: MAX_NUM_OF_QUESTION_OPTIONS - MIN_NUM_OF_QUESTION_OPTIONS + 1,
    }).map((v, i) => {
      return {
        value: i + MIN_NUM_OF_QUESTION_OPTIONS,
        text: i + MIN_NUM_OF_QUESTION_OPTIONS,
      }
    })
  }, [])

  return (
    <Segment basic key={1} className={styles.segment}>
      <Controller
        control={control}
        name="selectableOptions"
        render={({ field: { value: numOfAnswers, onChange } }) => {
          return (
            <div className={styles.ctrlContStyle}>
              <label className={styles.labelStyle}>
                {t('createQuestionPage.fields.numOfAnswers')}
              </label>
              <Form.Dropdown
                button
                compact
                options={options}
                value={numOfAnswers}
                onChange={(e, { value }) => {
                  onChange({ target: { value: Number(value) } })
                }}
                className={styles.dropdown}
              />
            </div>
          )
        }}
      />
    </Segment>
  )
}

export default SelectableOptionsSelect
