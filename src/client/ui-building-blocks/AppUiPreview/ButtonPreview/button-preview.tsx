import {
  AppDivider,
  AppHeader,
  AppButton,
  AppButtonGroup,
} from 'client/ui-building-blocks'

const ButtonPreview = () => {
  return (
    <>
      <AppHeader text="Variants" size="S4" dividing marginBottom />
      <AppButtonGroup centered>
        <AppButton text="Primary" variant="primary" />
        <AppButton text="Secondary" variant="secondary" />
        <AppButton text="Tertiary" variant="tertiary" />
        <AppButton text="Warning" variant="warning" />
        <AppButton text="Dark" variant="dark" />
      </AppButtonGroup>
      <AppDivider size="S4" />
      <AppHeader text="Sizes" size="S4" dividing marginBottom />
      <AppButtonGroup centered>
        <AppButton text="Size 2" size="S2" />
        <AppButton text="Size 3" size="S3" />
        <AppButton text="Size 4" size="S4" />
      </AppButtonGroup>
    </>
  )
}

export default ButtonPreview
