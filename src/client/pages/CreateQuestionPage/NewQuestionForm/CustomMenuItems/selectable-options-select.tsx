import { useEffect, useMemo } from 'react'
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { MAX_NUM_OF_QUESTION_OPTIONS } from 'atw-shared/utils'
import { CreateQuestionFormValues, QuestionType } from 'client/utils'
import { Segment, Form } from 'client/semantic-imports'

import styles from '../new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const MIN_NUM_OF_QUESTION_OPTIONS = {
  [QuestionType.Ranking]: 2,
  [QuestionType.Rating]: 1,
}

const SelectableOptionsSelect = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, watch, setValue } = form

  const type = watch('type')

  const options = useMemo(() => {
    return Array.from({
      length: MAX_NUM_OF_QUESTION_OPTIONS - MIN_NUM_OF_QUESTION_OPTIONS[type] + 1,
    }).map((v, i) => {
      return {
        value: i + MIN_NUM_OF_QUESTION_OPTIONS[type],
        text: i + MIN_NUM_OF_QUESTION_OPTIONS[type],
      }
    })
  }, [type])

  useEffect(() => {
    const subscription = watch(({ type, selectableOptions }, { name }) => {
      if (name === 'type') {
        if (!options.some(o => o.value === selectableOptions - 1)) {
          setValue('selectableOptions', MIN_NUM_OF_QUESTION_OPTIONS[type])
        }
      }
    })
    return () => subscription.unsubscribe()
  }, [watch, setValue, options])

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
