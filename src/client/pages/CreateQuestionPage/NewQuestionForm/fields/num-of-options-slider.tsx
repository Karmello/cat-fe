import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import Slider from 'rsuite/cjs/Slider/Slider'

import { MAX_NUM_OF_QUESTION_OPTIONS, QuestionType } from 'atw-shared/utils'
import { Segment } from 'client/semantic-imports'

import RenderMark from '../render-mark'
import globalStyles from 'client/styles/globals.module.scss'

const NumOfOptionsSlider = () => {
  const { t } = useTranslation()

  const { control, watch } = useFormContext()

  const type = watch('type')
  const numOfOptions = watch('numOfOptions')

  let step
  let min
  let max

  if (type === QuestionType.Rating) {
    step = 5
    min = 5
    max = 10
  } else {
    step = 1
    min = 2
    max = MAX_NUM_OF_QUESTION_OPTIONS
  }

  return (
    <>
      <div className={globalStyles.text}>
        {`${t('createQuestionPage.fields.numOfOptions')} (${numOfOptions})`}
      </div>
      <Segment basic>
        <Controller
          control={control}
          name="numOfOptions"
          render={({ field: { value, onChange } }) => {
            return (
              <Slider
                graduated
                tooltip={false}
                renderMark={n => <RenderMark n={n} value={numOfOptions} />}
                step={step}
                min={min}
                max={max}
                value={value}
                onChange={onChange}
              />
            )
          }}
        />
      </Segment>
    </>
  )
}

export default NumOfOptionsSlider
