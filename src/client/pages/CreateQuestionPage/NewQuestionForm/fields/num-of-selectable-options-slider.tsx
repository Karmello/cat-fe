import { useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import Slider from 'rsuite/cjs/Slider/Slider'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment } from 'client/semantic-imports'

import RenderMark from '../render-mark'
import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  min: number
  max: number
  disabled: boolean
}

const NumOfSelectableOptionsSlider = ({ min, max, disabled }: Props) => {
  const { t } = useTranslation()

  const { control, watch, setValue } = useFormContext<CreateQuestionFormValues>()

  useEffect(() => {
    const subscription = watch(({ numOfOptions, numOfSelectableOptions }, { name }) => {
      if (name === 'numOfOptions') {
        if (numOfSelectableOptions >= numOfOptions) {
          setValue('numOfSelectableOptions', numOfOptions - 1)
        }
      }
    })
    return () => subscription.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Controller
      control={control}
      name="numOfSelectableOptions"
      render={({ field: { value, onChange } }) => {
        return (
          <>
            <div className={globalStyles.text}>
              {`${t('createQuestionPage.fields.numOfSelectableOptions')} (${value})`}
            </div>
            {!disabled && (
              <Segment basic>
                <Slider
                  graduated
                  tooltip={false}
                  renderMark={n => <RenderMark n={n} value={value} />}
                  step={1}
                  min={min}
                  max={max}
                  value={value}
                  onChange={onChange}
                  disabled={disabled}
                />
              </Segment>
            )}
          </>
        )
      }}
    />
  )
}

export default NumOfSelectableOptionsSlider
