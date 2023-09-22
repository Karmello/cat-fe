import { useEffect } from 'react'
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Form } from 'client/semantic-imports'

import styles from '../new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const MaxNumOfOptionsSelect = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, watch, setValue } = form

  const selectableOptions = watch('selectableOptions')
  const minNumOfSelectableOptions = watch('numOfSelectableOptions.min')

  useEffect(() => {
    const subscription = watch(
      ({ selectableOptions, numOfSelectableOptions: { max } }, { name }) => {
        if (name === 'selectableOptions') {
          if (max > selectableOptions) {
            setValue('numOfSelectableOptions.max', selectableOptions)
          }
        }
      }
    )
    return () => subscription.unsubscribe()
  }, [watch, setValue])

  const options = Array.from({
    length: selectableOptions - minNumOfSelectableOptions,
  }).map((v, i) => {
    return {
      value: minNumOfSelectableOptions + 1 + i,
      text: minNumOfSelectableOptions + 1 + i,
    }
  })

  return (
    <Segment key={5} basic className={styles.segment}>
      <Controller
        control={control}
        name="numOfSelectableOptions.max"
        render={({ field: { value: max, onChange } }) => {
          return (
            <div className={styles.ctrlContStyle}>
              <label className={styles.labelStyle}>
                {t('createQuestionPage.fields.maxNumOfVotes')}
              </label>
              <Form.Dropdown
                button
                compact
                options={options}
                value={max}
                onChange={(e, { value }) => {
                  onChange({ target: { value: Number(value) } })
                }}
                disabled={options.length === 1}
                className={styles.dropdown}
              />
            </div>
          )
        }}
      />
    </Segment>
  )
}

export default MaxNumOfOptionsSelect
