import {
  AppDivider,
  AppFormInput,
  AppFormSelect,
  AppDatePicker,
  AppFormAutoComplete,
  AppSegment,
} from 'client/ui-building-blocks'

const FormPreview = () => {
  return (
    <AppSegment headerText="Example">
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
  )
}

export default FormPreview
