import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import RangeSlider from 'rsuite/cjs/RangeSlider/RangeSlider'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Divider } from 'client/semantic-imports'

import RenderMark from '../render-mark'
import globalStyles from 'client/styles/globals.module.scss'
import NumOfSelectableOptionsRadio from './num-of-selectable-options-radio'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const RangeOfSelectableOptionsSlider = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, watch } = form

  const numOfOptions = watch('numOfOptions')
  const multiChoice = watch('multiChoice')
  const exactNumOfSelectableOptions = watch('exactNumOfSelectableOptions')
  const rangeOfSelectableOptions = watch('rangeOfSelectableOptions')

  const min = 1
  const max = numOfOptions

  const hideSlider = numOfOptions <= 2 && multiChoice && !exactNumOfSelectableOptions

  return (
    <>
      <div className={globalStyles.text}>
        {`${t('createQuestionPage.fields.numOfSelectableOptions')} (${
          rangeOfSelectableOptions[0]
        } - ${rangeOfSelectableOptions[1]})`}
      </div>
      <Divider hidden />
      <NumOfSelectableOptionsRadio form={form} disableExact={hideSlider} />
      {!hideSlider ? (
        <Segment basic>
          <Controller
            control={control}
            name="rangeOfSelectableOptions"
            render={({ field: { value, onChange } }) => {
              return (
                <RangeSlider
                  graduated
                  tooltip={false}
                  renderMark={n => <RenderMark n={n} values={rangeOfSelectableOptions} />}
                  progress
                  step={1}
                  constraint={([start, end]) => start < end && end > start}
                  min={min}
                  max={max}
                  value={[value[0], value[1]]}
                  onChange={onChange}
                />
              )
            }}
          />
        </Segment>
      ) : null}
    </>
  )
}

export default RangeOfSelectableOptionsSlider
