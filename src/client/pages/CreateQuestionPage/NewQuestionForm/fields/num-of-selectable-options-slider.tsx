import { useEffect } from 'react'
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import Slider from 'rsuite/cjs/Slider/Slider'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment } from 'client/semantic-imports'

import RenderMark from '../render-mark'
import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const NumOfSelectableOptionsSlider = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, getValues, setValue } = form

  const { numOfOptions, numOfSelectableOptions } = getValues()

  useEffect(() => {
    if (numOfOptions <= numOfSelectableOptions) {
      setValue('numOfSelectableOptions', numOfOptions - 1)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numOfOptions])

  const max = numOfOptions - 1

  return (
    <Controller
      control={control}
      name="numOfSelectableOptions"
      render={({ field: { value, onChange } }) => {
        return (
          <>
            <div className={globalStyles.text}>
              {`${t('createQuestionPage.fields.numOfVotes')} (${value})`}
            </div>
            <Segment basic>
              <Slider
                graduated
                tooltip={false}
                renderMark={n => <RenderMark n={n} value={value} />}
                step={1}
                min={1}
                max={max}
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

export default NumOfSelectableOptionsSlider
