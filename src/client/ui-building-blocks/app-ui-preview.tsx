import keys from 'lodash/keys'

import {
  AppDivider,
  AppHeader,
  AppParagraph,
  AppSegment,
  AppIcon,
  AppGridLayout,
  APP_ICONS,
  IconName,
  AppPopup,
  ICON_SIZE,
  Size,
  AppButton,
  AppButtonGroup,
  AppChip,
  AppFormInput,
  AppFormSelect,
  AppDatePicker,
  AppFormAutoComplete,
} from 'client/ui-building-blocks'

const AppUiPreview = () => {
  return (
    <>
      <AppDivider size="S4" />
      <AppSegment centered size="S5">
        <AppHeader
          text="UI Building Blocks"
          size="S5"
          dividing
          marginBottom
          iconName="settings"
        />
        <AppParagraph
          text="UI wrapper components around Semantic UI React to create a bridge between application components and external UI framework and thus keep all UI logic in a separated place."
          marginBottom="S4"
        />

        <AppHeader text="Button variants" size="S4" dividing marginBottom />
        <AppButtonGroup centered>
          <AppButton text="Primary" variant="primary" />
          <AppButton text="Secondary" variant="secondary" />
          <AppButton text="Tertiary" variant="tertiary" />
          <AppButton text="Warning" variant="warning" />
          <AppButton text="Dark" variant="dark" />
        </AppButtonGroup>
        <AppDivider size="S4" />

        <AppHeader text="Button sizes" size="S4" dividing marginBottom />
        <AppButtonGroup centered>
          <AppButton text="Size 2" size="S2" />
          <AppButton text="Size 3" size="S3" />
          <AppButton text="Size 4" size="S4" />
        </AppButtonGroup>
        <AppDivider size="S4" />

        <AppHeader text="Chip sizes" size="S4" dividing marginBottom />
        <AppButtonGroup centered>
          <AppChip size="S2" text="Size 2" />
          <AppChip size="S3" text="Size 3" />
          <AppChip size="S4" text="Size 4" />
        </AppButtonGroup>
        <AppDivider size="S4" />

        <AppHeader text="Icons" size="S4" dividing marginBottom />
        <AppGridLayout>
          {keys(APP_ICONS).map((iconName: IconName) => (
            <AppPopup key={iconName} text={iconName}>
              <AppIcon name={iconName} size="S5" />
            </AppPopup>
          ))}
        </AppGridLayout>
        <AppDivider size="S4" />

        <AppHeader text="Icon size" size="S4" dividing marginBottom />
        <AppGridLayout>
          {keys(ICON_SIZE)
            .reverse()
            .map((size: Size) => (
              <AppPopup key={size} text={size}>
                <AppIcon name="cube" size={size} />
              </AppPopup>
            ))}
        </AppGridLayout>
        <AppDivider size="S4" />

        <AppHeader text="Header" size="S4" dividing marginBottom />
        <AppHeader text="This is size 1 header" size="S1" marginBottom="S1" centered />
        <AppHeader text="This is size 2 header" size="S2" marginBottom="S1" centered />
        <AppHeader text="This is size 3 header" size="S3" marginBottom="S1" centered />
        <AppHeader text="This is size 4 header" size="S4" marginBottom="S1" centered />
        <AppHeader text="This is size 5 header" size="S5" marginBottom="S1" centered />
        <AppHeader text="This is size 6 header" size="S6" marginBottom="S1" centered />
        <AppHeader text="This is size 7 header" size="S7" marginBottom="S4" centered />

        <AppHeader text="Header with icon" size="S4" dividing marginBottom />
        <AppHeader
          text="This is size 1 header with icon"
          size="S1"
          iconName="checked"
          marginBottom="S1"
          centered
        />
        <AppHeader
          text="This is size 2 header with icon"
          size="S2"
          iconName="checked"
          marginBottom="S1"
          centered
        />
        <AppHeader
          text="This is size 3 header with icon"
          size="S3"
          iconName="checked"
          marginBottom="S1"
          centered
        />
        <AppHeader
          text="This is size 4 header with icon"
          size="S4"
          iconName="checked"
          marginBottom="S1"
          centered
        />
        <AppHeader
          text="This is size 5 header with icon"
          size="S5"
          iconName="checked"
          marginBottom="S1"
          centered
        />
        <AppHeader
          text="This is size 6 header with icon"
          size="S6"
          iconName="checked"
          marginBottom="S1"
          centered
        />
        <AppHeader
          text="This is size 7 header with icon"
          size="S7"
          iconName="checked"
          marginBottom="S4"
          centered
        />

        <AppHeader text="Paragraph" size="S4" dividing marginBottom />
        <AppParagraph
          text="This is size 1 paragraph"
          size="S1"
          marginBottom="S1"
          centered
        />
        <AppParagraph
          text="This is size 2 paragraph"
          size="S2"
          marginBottom="S1"
          centered
        />
        <AppParagraph
          text="This is size 3 paragraph"
          size="S3"
          marginBottom="S1"
          centered
        />
        <AppParagraph
          text="This is size 4 paragraph"
          size="S4"
          marginBottom="S1"
          centered
        />
        <AppParagraph
          text="This is size 5 paragraph"
          size="S5"
          marginBottom="S1"
          centered
        />
        <AppParagraph
          text="This is size 6 paragraph"
          size="S6"
          marginBottom="S1"
          centered
        />
        <AppParagraph
          text="This is size 7 paragraph"
          size="S7"
          centered
          marginBottom="S4"
        />

        <AppHeader text="Form" size="S4" dividing marginBottom />
        <AppFormInput label="Input" value="value" onChange={() => null} />
        <AppDivider />
        <AppFormSelect
          label="Select"
          value="value"
          options={[
            { value: 'value1', text: 'Option1' },
            { value: 'value2', text: 'Option2' },
            { value: 'value3', text: 'Option3' },
          ]}
          onChange={() => null}
        />
        <AppDivider />
        <AppDatePicker
          label="Date picker"
          value={new Date().toString()}
          minDate={new Date()}
          onChange={() => null}
        />
        <AppDivider />
        <AppFormAutoComplete
          label="Autocomplete"
          placeholder="Choose ..."
          value="value1"
          options={[
            { value: 'value1', text: 'Option1' },
            { value: 'value2', text: 'Option2' },
            { value: 'value3', text: 'Option3' },
          ]}
          onChange={() => null}
          multiple
        />
      </AppSegment>
      <AppDivider size="S6" />
    </>
  )
}

export default AppUiPreview
