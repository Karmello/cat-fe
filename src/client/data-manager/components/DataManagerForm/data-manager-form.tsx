import { Controller, useFormContext } from 'react-hook-form'

import {
  AppButton,
  AppDivider,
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
    <>
      <AppDivider size="xsmall" />
      <AppFlexContainer alignItems="flex-end" rowGap="30px">
        <AppFlexItem flexGrow={1}>
          <AppFlexContainer alignItems="flex-end" columnGap="10px" rowGap="20px">
            <AppFlexItem flexGrow={1}>
              <CategorySelect isLoading={isFetchingQuestionProposal} />
            </AppFlexItem>
            <AppFlexItem flexGrow={1}>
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
          </AppFlexContainer>
        </AppFlexItem>
        <AppFlexItem flexGrow={3}>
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
      <AppDivider />
    </>
  )
}
