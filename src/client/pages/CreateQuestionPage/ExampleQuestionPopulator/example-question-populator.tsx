import { UseFormReturn } from 'react-hook-form'

import { Button } from 'client/semantic-imports'
import { CreateQuestionFormValues } from 'client/utils'

import { oneOfTwo, multiChoice } from '../new-question-mocks'

import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const ids = {
  oneOfTwo: 'one-of-two',
  multiChoice: 'multi-choice',
}

const ExampleQuestionPopulator = ({ form }: Props) => {
  const onClick = (e, data) => {
    switch (data.id) {
      case ids.oneOfTwo:
        form.reset(oneOfTwo, {
          keepDefaultValues: true,
        })
        break
      case ids.multiChoice:
        form.reset(multiChoice, {
          keepDefaultValues: true,
        })
        break
    }
  }

  return (
    <>
      <Button
        id={ids.oneOfTwo}
        className={globalStyles.primaryBtn}
        content="One of two"
        onClick={onClick}
      />
      <Button
        id={ids.multiChoice}
        className={globalStyles.primaryBtn}
        content="Multichoice"
        onClick={onClick}
      />
    </>
  )
}

export default ExampleQuestionPopulator
