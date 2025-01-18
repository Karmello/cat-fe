"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IMAGE_INPUT_ID = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const Slider_1 = __importDefault(require("rsuite/cjs/Slider/Slider"));
const utils_1 = require("cat-shared/utils");
const services_1 = require("client/services");
const api_1 = require("client/api");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const cropper_section_1 = __importDefault(require("./CropperSection/cropper-section"));
const defaults_1 = __importDefault(require("./defaults"));
const getCroppedImg_1 = __importDefault(require("./helpers/getCroppedImg"));
const base64ToFile_1 = __importDefault(require("./helpers/base64ToFile"));
const upload_avatar_form_module_scss_1 = __importDefault(require("./upload-avatar-form.module.scss"));
exports.IMAGE_INPUT_ID = 'upload-avatar-img-input';
let imageInputElem;
const UploadAvatarForm = ({ userId }) => {
    const [cropper, setCropper] = (0, react_1.useState)(defaults_1.default);
    const [croppedAreaPixels, setCroppedAreaPixels] = (0, react_1.useState)(null);
    const [isLoading, setLoading] = (0, react_1.useState)(false);
    const { t } = (0, react_i18next_1.useTranslation)();
    const { awsBucketUrl } = (0, hooks_1.useEnvContext)();
    const { mutateAsync: updateUserAvatar } = (0, api_1.useUpdateUserAvatar)();
    (0, react_1.useEffect)(() => {
        imageInputElem = document.getElementById(exports.IMAGE_INPUT_ID);
    }, []);
    const onOpenClick = () => {
        var _a;
        (_a = document.getElementById(exports.IMAGE_INPUT_ID)) === null || _a === void 0 ? void 0 : _a.click();
    };
    const onResetClick = () => setCropper(Object.assign(Object.assign({}, cropper), { zoom: defaults_1.default.zoom, rotation: defaults_1.default.rotation, image: cropper.image }));
    const onCancelClick = () => {
        setCropper(defaults_1.default);
        imageInputElem.value = '';
    };
    const onChoose = (e) => {
        if (!/(\.jpg|\.jpeg|\.png)$/i.exec(imageInputElem.value)) {
            (0, services_1.displaySnackBar)({
                type: utils_1.AppMsgType.Warning,
                text: t('settingsPage.avatar.messages.warning'),
            });
            return;
        }
        setLoading(true);
        const fileReader = new FileReader();
        fileReader.onloadend = () => {
            setTimeout(() => {
                setCropper(Object.assign(Object.assign({}, defaults_1.default), { image: fileReader.result }));
                setLoading(false);
            }, 250);
        };
        const target = e.target;
        if (target.files[0]) {
            const file = target.files[0];
            fileReader.readAsDataURL(file);
        }
    };
    const onUploadClick = () => {
        setLoading(true);
        setTimeout(() => {
            const url = (0, services_1.getUserAvatarUrl)(awsBucketUrl, userId);
            const file = (0, base64ToFile_1.default)(cropper.image, 'avatar.png');
            const fileUrl = URL.createObjectURL(file);
            (0, getCroppedImg_1.default)(fileUrl, croppedAreaPixels, cropper.rotation)
                .then(croppedBase64 => {
                updateUserAvatar({ _id: userId, data: croppedBase64 })
                    .then(res => {
                    (0, services_1.removeBlob)(url);
                    setCropper(defaults_1.default);
                    setLoading(false);
                    imageInputElem.value = '';
                    if (res.msg) {
                        (0, services_1.displaySnackBar)(res.msg);
                    }
                })
                    .catch(err => {
                    handleError(err);
                });
            })
                .catch(err => {
                handleError(err);
            });
        }, 250);
    };
    const handleError = err => {
        setCropper(defaults_1.default);
        setLoading(false);
        imageInputElem.value = '';
        if (err.msg) {
            (0, services_1.displaySnackBar)(err.msg);
        }
    };
    const disabled = !cropper.image || isLoading;
    const onZoomChange = value => setCropper(Object.assign(Object.assign({}, cropper), { zoom: Number(value) }));
    const onRotationChange = value => setCropper(Object.assign(Object.assign({}, cropper), { rotation: Number(value) }));
    const { minZoom, maxZoom } = defaults_1.default;
    return ((0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { maxWidth: "large", centered: true, children: [(0, jsx_runtime_1.jsx)("input", { id: exports.IMAGE_INPUT_ID, type: "file", accept: ".png,.jpg,.jpeg", style: { display: 'none' }, onChange: onChoose }), (0, jsx_runtime_1.jsxs)("div", { className: upload_avatar_form_module_scss_1.default.uploadAvatarForm, children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", text: t('settingsPage.buttons.open'), disabled: isLoading, onClick: onOpenClick, fullWidth: true }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('settingsPage.avatar.sliders.zoom'), size: "small", disabled: disabled }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)("div", { className: upload_avatar_form_module_scss_1.default.slider, children: (0, jsx_runtime_1.jsx)(Slider_1.default, { value: cropper.zoom, min: minZoom, max: maxZoom, step: 0.001, tooltip: false, disabled: disabled, onChange: onZoomChange }) }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {}), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('settingsPage.avatar.sliders.rotation'), size: "small", disabled: disabled }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)("div", { className: upload_avatar_form_module_scss_1.default.slider, children: (0, jsx_runtime_1.jsx)(Slider_1.default, { value: cropper.rotation, min: 0, max: 360, step: 0.001, tooltip: false, disabled: disabled, onChange: onRotationChange }) }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { fullWidth: true, gapSize: "xsmall", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", size: "small", text: t('settingsPage.buttons.upload'), onClick: onUploadClick, disabled: disabled, loading: isLoading }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", size: "small", text: t('common.buttons.reset'), disabled: disabled, onClick: onResetClick }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", size: "small", text: t('common.buttons.cancel'), disabled: disabled, onClick: onCancelClick })] })] }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(cropper_section_1.default, { cropper: cropper, setCropper: setCropper, setCroppedAreaPixels: setCroppedAreaPixels, userId: userId }) })] })] }));
};
exports.default = UploadAvatarForm;
//# sourceMappingURL=upload-avatar-form.js.map