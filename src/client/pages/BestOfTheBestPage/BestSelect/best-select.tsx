import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { Divider, FlexContainer, Paragraph, Select, SelectProps } from '@karmello/ui-bb'

export enum SelectOption {
  MOST_CORRECT_ANSWERS = 'most_correct_answers',
  TOP_CORRECTNESS = 'top_correctness',
  MOST_ANSWERS = 'most_answers',
}

export const BestSelect = ({ value, onChange, disabled }: Partial<SelectProps>) => {
  const { t } = useTranslation('cat')

  const INFO_TEXT = useMemo(
    () => ({
      [SelectOption.MOST_CORRECT_ANSWERS]: t('bestOfTheBestPage.info', {
        returnObjects: true,
      })[0],
      [SelectOption.TOP_CORRECTNESS]: t('bestOfTheBestPage.info', {
        returnObjects: true,
      })[1],
      [SelectOption.MOST_ANSWERS]: t('bestOfTheBestPage.info', {
        returnObjects: true,
      })[2],
    }),
    []
  )

  const OPTIONS = useMemo(
    () => [
      {
        value: SelectOption.MOST_CORRECT_ANSWERS,
        text: t('bestOfTheBestPage.options', { returnObjects: true })[0],
      },
      {
        value: SelectOption.TOP_CORRECTNESS,
        text: t('bestOfTheBestPage.options', { returnObjects: true })[1],
      },
      {
        value: SelectOption.MOST_ANSWERS,
        text: t('bestOfTheBestPage.options', { returnObjects: true })[2],
      },
    ],
    []
  )

  return (
    <>
      <FlexContainer style={{ justifyContent: 'flex-end' }}>
        <Select options={OPTIONS} value={value} onChange={onChange} disabled={disabled} />
      </FlexContainer>
      <Divider size="s" />
      <Paragraph>{INFO_TEXT[value]}</Paragraph>
    </>
  )
}
