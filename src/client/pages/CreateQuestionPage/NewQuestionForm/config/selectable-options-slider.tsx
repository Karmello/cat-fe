import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import Slider from 'rsuite/cjs/Slider/Slider'

import { MAX_NUM_OF_QUESTION_OPTIONS } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Divider } from 'client/semantic-imports'

import globalStyles from 'client/styles/globals.module.scss'
import styles from '../new-question-form.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const MIN_NUM_OF_QUESTION_OPTIONS = 2

const SelectableOptionsSlider = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control } = form

  return (
    <Controller
      control={control}
      name="selectableOptions.exact"
      render={({ field: { value, onChange } }) => {
        return (
          <>
            <div className={globalStyles.text}>
              {t('createQuestionPage.fields.numOfVotes')}
            </div>
            <Segment basic>
              <Slider
                graduated
                progress
                tooltip={false}
                min={MIN_NUM_OF_QUESTION_OPTIONS}
                max={MAX_NUM_OF_QUESTION_OPTIONS}
                step={1}
                renderMark={n => n}
                value={value}
                onChange={onChange}
              />
            </Segment>
          </>
        )
      }}
    />
  )
}

export default SelectableOptionsSlider
