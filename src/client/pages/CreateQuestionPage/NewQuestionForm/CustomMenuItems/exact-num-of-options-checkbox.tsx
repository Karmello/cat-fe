import { useEffect } from 'react'
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Form } from 'client/semantic-imports'

import styles from '../new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const ExactNumOfOptionsCheckbox = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, watch, resetField } = form

  useEffect(() => {
    const subscription = watch(({ type }, { name }) => {
      if (name === 'type') {
        resetField('numOfSelectableOptions.exact')
      }
    })
    return () => subscription.unsubscribe()
  }, [watch, resetField])

  return (
    <Segment basic key={2} className={styles.segment}>
      <Controller
        control={control}
        name="exactNumOfSelectableOptions"
        render={({ field: { value, onChange } }) => {
          return (
            <div className={styles.ctrlContStyle}>
              <Form.Checkbox
                label={
                  <label className={styles.labelStyle} style={{ lineHeight: '18px' }}>
                    {t('createQuestionPage.fields.exactNumOfVotes')}
                  </label>
                }
                checked={value}
                onChange={(e, { checked }) => {
                  onChange({ target: { value: checked } })
                }}
              />
            </div>
          )
        }}
      />
    </Segment>
  )
}

export default ExactNumOfOptionsCheckbox
