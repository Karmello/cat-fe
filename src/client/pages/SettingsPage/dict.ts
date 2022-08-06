import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Settings',
    tabs: {
      personalDetails: 'User details',
      profilePicture: 'Avatar',
      password: 'Password',
      payment: 'Payment',
      deactivation: 'Deactivation',
    },
    userDetails: {
      fields: {
        username: 'Username',
        dateOfBirth: {
          label: 'Date of birth',
          placeholder: 'Select ...',
          format: 'DD-MM-YYYY',
        },
        country: {
          label: 'Country of residence',
          placeholder: 'Select ...',
        },
        sex: 'Sex',
      },
      messages: {
        saved: 'Saved !',
      },
    },
    avatar: {
      sliders: {
        zoom: 'Zoom',
        rotation: 'Rotation',
      },
      messages: {
        success: 'Uploaded !',
        warning: 'Allowed formats: png, jpg, jpeg.',
        error: 'Something went wrong. Please try again.',
      },
    },
    password: {
      fields: {
        currentPassword: 'Current password',
        newPassword: 'New password',
      },
      messages: {
        saved: 'Saved !',
      },
    },
    payment: {
      freeAccountInfo: 'This account is free of charge.',
      buttons: {
        makePayment: 'Make payment',
        seeTransactionDetails: 'Transaction details',
      },
    },
    deactivation: {
      info: 'You can use this form to completely deactivate your account. Deactivation means your profile, all questions you ever created and all your answers to questions created by others will be removed. After submitting this form, you will receive an email with deactivation link which you have to click to confirm your decision and finalize deactivation. You will be able to use the same email to register with us again, but your content will never be restored.',
      label: 'I would like to deactivate my account.',
      confirmModal: {
        header: 'Deactivation',
        snackBarMsg: 'Please check your mailbox for deactivation link.',
      },
    },
    buttons: {
      submit: 'Submit',
      upload: 'Upload',
      open: 'Open ...',
      clear: 'Clear',
      reset: 'Reset',
      deactivate: 'Deactivate',
      save: 'Save',
    },
    loader: 'Submitting ...',
  },
}
