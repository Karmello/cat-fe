import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Form } from 'client/semantic-imports'

import styles from '../new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const CanBeReansweredCheckbox = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control } = form

  return (
    <Segment basic key={6} className={styles.segment}>
      <Controller
        control={control}
        name="canBeReanswered"
        render={({ field: { value, onChange } }) => {
          return (
            <div className={styles.ctrlContStyle}>
              <Form.Checkbox
                label={
                  <label className={styles.labelStyle} style={{ lineHeight: '18px' }}>
                    {t('createQuestionPage.fields.canBeReanswered')}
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

export default CanBeReansweredCheckbox
