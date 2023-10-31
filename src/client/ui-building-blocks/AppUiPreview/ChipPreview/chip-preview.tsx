import { AppHeader, AppButtonGroup, AppChip } from 'client/ui-building-blocks'

const ChipPreview = () => {
  return (
    <>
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
