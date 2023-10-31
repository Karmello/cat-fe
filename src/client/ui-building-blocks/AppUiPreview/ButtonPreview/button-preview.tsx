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
      <AppButtonGroup>
        <AppButton text="Primary" variant="primary" />
        <AppButton text="Secondary" variant="secondary" />
        <AppButton text="Tertiary" variant="tertiary" />
        <AppButton text="Warning" variant="warning" />
        <AppButton text="Dark" variant="dark" />
      </AppButtonGroup>
      <AppDivider size="S4" />
      <AppHeader text="Sizes" size="S4" dividing marginBottom />
      <AppButtonGroup>
        <AppButton text="Size 2" size="S2" />
        <AppButton text="Size 3" size="S3" />
        <AppButton text="Size 4" size="S4" />
      </AppButtonGroup>
      <AppDivider />
      <AppButton text="Full width" fullWidth />
      <AppDivider size="S4" />
      <AppHeader text="Alignment" size="S4" dividing marginBottom />
      <AppButton text="Left aligned" />
      <AppDivider />
      <AppButton text="Centered" centered />
      <AppDivider size="S4" />
      <AppHeader text="Icon" size="S4" dividing marginBottom />
      <AppButtonGroup>
        <AppButton text="Approved" iconName="checked" />
        <AppButton text="Share" iconName="share" variant="secondary" />
        <AppButton iconName="forward" variant="tertiary" />
      </AppButtonGroup>
    </>
  )
}

export default ButtonPreview
