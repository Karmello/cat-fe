import { Lang } from 'atw-shared/utils'

export default {
  [Lang.EN]: {
    header: 'Settings',
    tabs: {
      appSettings: 'Application settings',
      personalDetails: 'Personal details',
      profilePicture: 'Profile picture',
      password: 'Password',
      payment: 'Payment',
      deactivation: 'Account deactivation',
    },
    appSettings: {
      fields: {
        theme: {
          label: 'Theme',
          options: {
            light: 'Light',
            dark: 'Dark',
          },
        },
        lang: {
          label: 'Language',
          options: {
            en: 'English',
            pl: 'Polish',
          },
        },
      },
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
    },
    payment: {
      freeAccountInfo: 'This account is free of charge.',
      buttons: {
        makePayment: 'Make payment',
        seeTransactionDetails: 'Transaction details',
      },
    },
    deactivation: {
      info: 'You can use this form to completely deactivate your account. Deactivation means your profile, all your surveys and survey answers will be removed. After you submit, you will receive an email with deactivation link which you need to open in order to confirm your decision and finalize deactivation. You will be able to use the same email to register with us again, but your content will never be restored.',
      label: 'I would like to deactivate my account.',
    },
    buttons: {
      upload: 'Upload',
      open: 'Open ...',
      clear: 'Clear',
      reset: 'Reset',
    },
  },
}
