import { UseFormReturn } from 'react-hook-form'

import { Button } from 'client/semantic-imports'
import { CreateQuestionFormValues } from 'client/utils'

import { oneOfTwo } from '../new-question-mocks'

import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const ids = {
  oneOfTwo: 'one-of-two',
}

const ExampleQuestionPopulator = ({ form }: Props) => {
  const onClick = (e, data) => {
    switch (data.id) {
      case ids.oneOfTwo:
        form.reset(oneOfTwo, {
          keepDefaultValues: true,
        })
    }
  }

  return (
    <Button
      id={ids.oneOfTwo}
      className={globalStyles.primaryBtn}
      content="One of two"
      onClick={onClick}
    />
  )
}

export default ExampleQuestionPopulator
