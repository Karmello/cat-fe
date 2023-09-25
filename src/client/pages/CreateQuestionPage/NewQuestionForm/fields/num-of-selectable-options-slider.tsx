import { useEffect } from 'react'
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import Slider from 'rsuite/cjs/Slider/Slider'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Divider } from 'client/semantic-imports'

import RenderMark from '../render-mark'
import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const NumOfSelectableOptionsSlider = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, watch, setValue } = form

  const numOfOptions = watch('numOfOptions')
  const multiChoice = watch('multiChoice')
  const exactNumOfSelectableOptions = watch('exactNumOfSelectableOptions')
  const numOfSelectableOptions = watch('numOfSelectableOptions')

  const min = multiChoice ? 2 : 1
  const max = multiChoice ? numOfOptions - 1 : 1

  useEffect(() => {
    if (multiChoice) {
      if (numOfSelectableOptions < min || numOfSelectableOptions > max) {
        setValue('numOfSelectableOptions', min)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [multiChoice])

  if (!multiChoice || !exactNumOfSelectableOptions) {
    return null
  }

  return (
    <>
      <Divider hidden />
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
                  min={min}
                  max={max}
                  value={value}
                  onChange={onChange}
                />
              </Segment>
            </>
          )
        }}
      />
      <Divider hidden />
    </>
  )
}

export default NumOfSelectableOptionsSlider
