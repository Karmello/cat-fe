import {
  AppFormInput,
  AppFormSelect,
  AppDatePicker,
  AppFormAutoComplete,
  AppSegment,
  AppForm,
  AppGroup,
  AppButton,
} from 'client/ui-building-blocks'

const FormPreview = () => {
  return (
    <AppSegment headerText="Example" headerMarginBottom="small">
      <AppForm onSubmit={() => null}>
        <AppFormInput label="Input" value="value" onChange={() => null} />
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
        <AppDatePicker
          label="Date picker"
          value={new Date().toString()}
          minDate={new Date()}
          onChange={() => null}
        />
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
        <AppGroup centered>
          <AppButton text="Submit" />
          <AppButton text="Clear" variant="blank" />
        </AppGroup>
      </AppForm>
    </AppSegment>
  )
}

export default FormPreview
