import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import Slider from 'rsuite/cjs/Slider/Slider'

import { MAX_NUM_OF_QUESTION_OPTIONS } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { Segment } from 'client/semantic-imports'

import RenderMark from '../render-mark'
import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  min: number
}

const NumOfOptionsSlider = ({ form, min }: Props) => {
  const { t } = useTranslation()

  const { control } = form

  return (
    <Controller
      control={control}
      name="numOfOptions"
      render={({ field: { value, onChange } }) => {
        return (
          <>
            <div className={globalStyles.text}>
              {`${t('createQuestionPage.fields.numOfAnswers')} (${value})`}
            </div>
            <Segment basic>
              <Slider
                graduated
                tooltip={false}
                min={min}
                max={MAX_NUM_OF_QUESTION_OPTIONS}
                step={1}
                renderMark={n => <RenderMark n={n} value={value} />}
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

export default NumOfOptionsSlider
