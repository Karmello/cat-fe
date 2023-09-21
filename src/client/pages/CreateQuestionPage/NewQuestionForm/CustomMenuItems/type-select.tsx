import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Segment, Form } from 'client/semantic-imports'
import { CreateQuestionFormValues, QuestionType } from 'client/utils'

import styles from '../new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const TypeSelect = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control } = form

  return (
    <Segment basic key={0} className={styles.segment}>
      <Controller
        control={control}
        name="type"
        render={({ field: { value: type, onChange } }) => {
          return (
            <div className={styles.ctrlContStyle}>
              <label className={styles.labelStyle}>
                {t('createQuestionPage.fields.type.label')}
              </label>
              <Form.Dropdown
                button
                compact
                options={[
                  {
                    value: QuestionType.Ranking,
                    text: t('createQuestionPage.fields.type.options.ranking'),
                  },
                  {
                    value: QuestionType.Rating,
                    text: t('createQuestionPage.fields.type.options.rating'),
                  },
                ]}
                value={type}
                onChange={(e, { value }) => {
                  onChange({ target: { value } })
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

export default TypeSelect
