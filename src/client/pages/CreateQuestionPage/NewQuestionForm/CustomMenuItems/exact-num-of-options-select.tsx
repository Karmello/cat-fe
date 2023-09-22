import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Form } from 'client/semantic-imports'

import styles from '../new-question-form.module.scss'
import { useEffect } from 'react'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const ExactNumOfOptionsSelect = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, watch, setValue } = form

  const selectableOptions = watch('selectableOptions')

  useEffect(() => {
    const subscription = watch(
      ({ selectableOptions, numOfSelectableOptions: { exact } }, { name }) => {
        if (name === 'selectableOptions') {
          if (exact >= selectableOptions) {
            setValue('numOfSelectableOptions.exact', selectableOptions - 1)
          }
        }
      }
    )
    return () => subscription.unsubscribe()
  }, [watch, setValue])

  const options = Array.from({ length: selectableOptions - 1 }).map((v, i) => {
    return {
      value: i + 1,
      text: i + 1,
    }
  })

  return (
    <Segment key={3} basic className={styles.segment}>
      <Controller
        control={control}
        name="numOfSelectableOptions.exact"
        render={({ field: { value, onChange } }) => {
          return (
            <div className={styles.ctrlContStyle}>
              <label className={styles.labelStyle}>
                {t('createQuestionPage.fields.numOfVotes')}
              </label>
              <Form.Dropdown
                button
                compact
                options={options}
                value={value}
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

export default ExactNumOfOptionsSelect
