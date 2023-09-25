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

  const { control, watch } = form

  const numOfOptions = watch('numOfOptions')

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
                step={1}
                min={min}
                max={MAX_NUM_OF_QUESTION_OPTIONS}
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
