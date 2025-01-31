import { Controller, useFormContext } from 'react-hook-form'

import {
  AppButton,
  AppFormInput,
  AppFlexContainer,
  AppFlexItem,
} from 'client/ui-building-blocks'

import CategorySelect from 'client/pages/CreateQuestionPage/NewQuestionForm/fields/category-select'

type Props = {
  isFetchingQuestionProposal: boolean
  onGenerateQuestionBtnClick: () => void
}

export const DataManagerForm = ({
  isFetchingQuestionProposal = false,
  onGenerateQuestionBtnClick,
}: Props) => {
  const { control } = useFormContext()

  return (
    <AppFlexContainer alignItems="flex-end" columnGap="10px">
      <AppFlexItem>
        <CategorySelect isLoading={isFetchingQuestionProposal} />
      </AppFlexItem>
      <AppFlexItem>
        <Controller
          control={control}
          name="subject"
          disabled={isFetchingQuestionProposal}
          render={({ field: { value, onChange } }) => {
            return (
              <AppFormInput
                value={value}
                label="Subject"
                placeholder="..."
                disabled={isFetchingQuestionProposal}
                onChange={onChange}
              />
            )
          }}
        />
      </AppFlexItem>
      <AppFlexItem flexGrow={1}>
        <AppButton
          variant="info"
          text="Generate question"
          position="right"
          loading={isFetchingQuestionProposal}
          disabled={isFetchingQuestionProposal}
          onClick={onGenerateQuestionBtnClick}
        />
      </AppFlexItem>
    </AppFlexContainer>
  )
}
