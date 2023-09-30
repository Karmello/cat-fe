import { useFormContext } from 'react-hook-form'

import { QuestionType } from 'atw-shared/utils'
import { Divider } from 'client/semantic-imports'

import NumOfOptionsSlider from '../fields/num-of-options-slider'
import CanBeReansweredCheckbox from '../fields/can-be-reanswered-checkbox'

const RatingForm = () => {
  const { getValues } = useFormContext()

  const { type } = getValues()

  if (type !== QuestionType.Rating) {
    return null
  }

  return (
    <>
      <NumOfOptionsSlider step={5} min={5} max={10} defaultValue={5} />
      <Divider section />
      <CanBeReansweredCheckbox />
    </>
  )
}

export default RatingForm
