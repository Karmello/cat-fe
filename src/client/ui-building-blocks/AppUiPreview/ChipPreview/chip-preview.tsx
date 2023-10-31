import { AppHeader, AppButtonGroup, AppChip, AppDivider } from 'client/ui-building-blocks'

const ChipPreview = () => {
  return (
    <>
      <AppHeader text="Variants" size="S4" dividing marginBottom />
      <AppButtonGroup centered>
        <AppChip text="Filled" variant="filled" />
        <AppChip text="Outlined" variant="outlined" />
        <AppChip text="Blank" variant="blank" />
        <AppChip text="Warning" variant="warning" />
        <AppChip text="Dark" variant="dark" />
      </AppButtonGroup>
      <AppDivider size="S4" />
      <AppHeader text="Sizes" size="S4" dividing marginBottom />
      <AppButtonGroup centered>
        <AppChip size="S2" text="Size 2" />
        <AppChip size="S3" text="Size 3" />
        <AppChip size="S4" text="Size 4" />
      </AppButtonGroup>
    </>
  )
}

export default ChipPreview
