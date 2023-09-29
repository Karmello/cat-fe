import { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import keys from 'lodash/keys'

import { Button } from 'client/semantic-imports'
import { CreateQuestionFormValues } from 'client/utils'

import { oneOfTwo, multiChoice, rating } from '../new-question-mocks'

import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const examples = {
  oneOfTwo,
  multiChoice,
  rating,
}

const ExampleQuestionPopulator = ({ form }: Props) => {
  const { t } = useTranslation()

  const onClick = (e, data) => {
    form.reset(examples[data.id], {
      keepDefaultValues: true,
    })
  }

  return (
    <>
      {keys(examples).map(key => (
        <Button
          key={key}
          id={key}
          content={t(`createQuestionPage.exampleQuestionPopulator.${key}`)}
          onClick={onClick}
          className={globalStyles.primaryBtn}
        />
      ))}
    </>
  )
}

export default ExampleQuestionPopulator
