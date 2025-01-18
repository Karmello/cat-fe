"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("cat-shared/utils");
const utils_2 = require("client/utils");
exports.default = {
    [utils_1.Lang.EN]: {
        topBar: {
            appName: utils_2.APP_NAME,
            appNameShort: utils_2.APP_NAME_SHORT,
            browse: {
                label: 'Actions',
                items: {
                    all: 'Question browser',
                    random: 'Randomizer',
                },
            },
            creator: 'Creator',
            menu: {
                label: 'Account',
                items: {
                    profile: 'Profile',
                    settings: 'Settings',
                    logout: 'Log out',
                    login: 'Log in',
                    register: 'Register',
                },
            },
            loggedInAs: 'Logged in as',
            loggedOut: 'Logged out',
            dontHaveAnAccount: "Don't have an account yet ? Click to register",
        },
        footer: {
            section1: {
                header: 'About',
                content: 'Although the app has been officially released to production it is still being developed and new features are expected to be coming out constantly in the future.',
            },
            section2: {
                header: 'Contact',
                content: 'Do not hesitate to get in touch in case you have some questions, comments or suggestions.',
            },
            section3: {
                header: 'Donation',
                content: "You don't know what to do with you money ? Donate using STRIPE PAYMENTS.",
            },
        },
        activationBox: {
            description: 'Please confirm your email address in order to activate your account.',
            buttons: {
                send: 'Send activation link',
                sent: 'Activation link sent',
            },
        },
    },
};
//# sourceMappingURL=dict.js.map