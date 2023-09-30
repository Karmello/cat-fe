import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import { MAX_NUM_OF_QUESTION_OPTIONS, QuestionType } from 'atw-shared/utils'
import { Divider } from 'client/semantic-imports'

import NumOfOptionsSlider from '../fields/num-of-options-slider'
import MultiChoiceRadio from '../fields/multi-choice-radio'
import NumOfSelectableOptionsSlider from '../fields/num-of-selectable-options-slider'
import RangeOfSelectableOptionsSlider from '../fields/range-of-selectable-options-slider'
import CanBeReansweredCheckbox from '../fields/can-be-reanswered-checkbox'
import OptionInputs from '../fields/option-inputs'

type Props = {
  isCreatingQuestion: boolean
}

const RankingForm = ({ isCreatingQuestion }: Props) => {
  const { watch, setValue, getValues } = useFormContext()

  useEffect(() => {
    const subscription = watch(
      (
        {
          type,
          numOfOptions,
          multiChoice,
          exactNumOfSelectableOptions,
          numOfSelectableOptions,
          rangeOfSelectableOptions,
        },
        { name }
      ) => {
        if (
          ['numOfOptions', 'multiChoice', 'exactNumOfSelectableOptions'].includes(name)
        ) {
          if (type === QuestionType.Ranking) {
            if (multiChoice) {
              if (exactNumOfSelectableOptions) {
                if (numOfOptions <= 2) {
                  setValue('exactNumOfSelectableOptions', false)
                } else if (numOfOptions === 3) {
                  setValue('numOfSelectableOptions', 2)
                }

                if (numOfSelectableOptions < 2) {
                  setValue('numOfSelectableOptions', 2)
                } else if (numOfSelectableOptions >= numOfOptions) {
                  setValue('numOfSelectableOptions', numOfOptions - 1)
                }
              } else {
                if (rangeOfSelectableOptions[1] > numOfOptions) {
                  setValue('rangeOfSelectableOptions', [
                    rangeOfSelectableOptions[0] >= numOfOptions
                      ? numOfOptions - 1
                      : rangeOfSelectableOptions[0],
                    numOfOptions,
                  ])
                }
              }
            }
          }
        }
      }
    )
    return () => subscription.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { type, multiChoice, exactNumOfSelectableOptions } = getValues()

  if (type !== QuestionType.Ranking) {
    return null
  }

  return (
    <>
      <NumOfOptionsSlider
        step={1}
        min={2}
        max={MAX_NUM_OF_QUESTION_OPTIONS}
        defaultValue={2}
      />
      <Divider section />
      <MultiChoiceRadio />
      {multiChoice ? (
        <>
          <Divider section />
          {exactNumOfSelectableOptions ? (
            <NumOfSelectableOptionsSlider />
          ) : (
            <RangeOfSelectableOptionsSlider />
          )}
        </>
      ) : null}
      <Divider section />
      <CanBeReansweredCheckbox />
      <Divider section />
      <Divider hidden />
      <OptionInputs isLoading={isCreatingQuestion} defaultValue={2} />
    </>
  )
}

export default RankingForm
