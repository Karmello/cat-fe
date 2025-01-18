"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const aws_1 = require("client/aws");
const services_1 = require("client/services");
const __1 = require("..");
const AppBlobImage = ({ src, size = 'medium', rounded = true, defaultImg, onClick, }) => {
    const [blobUrl, setBlobUrl] = (0, react_1.useState)(null);
    const [isMounted, setIsMounted] = (0, react_1.useState)(true);
    const loadImg = (imgSrc) => {
        const img = new Image();
        img.onload = () => setTimeout(() => setBlobUrl(imgSrc), 500);
        img.onerror = () => setBlobUrl(null);
        img.src = imgSrc;
    };
    (0, react_1.useEffect)(() => {
        return () => {
            setIsMounted(false);
        };
    }, []);
    (0, react_1.useEffect)(() => {
        if (src) {
            const blobToSet = (0, services_1.getBlob)(src);
            if (blobToSet === undefined) {
                setBlobUrl(null);
                (0, aws_1.readFromBucket)(src).then(res => {
                    if (isMounted) {
                        const url = (0, services_1.imgResToBlobUrl)(res);
                        (0, services_1.setBlob)(src, url);
                        loadImg(url);
                    }
                }, () => {
                    isMounted && (0, services_1.setBlob)(src, null);
                });
            }
            else {
                setBlobUrl(blobToSet);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [src, defaultImg]);
    const handleOnClick = e => {
        e.stopPropagation();
        onClick();
    };
    return src && blobUrl ? ((0, jsx_runtime_1.jsx)("div", { "data-testid": "loaded-image", children: (0, jsx_runtime_1.jsx)(__1.AppImage, Object.assign({ src: blobUrl, onClick: onClick ? handleOnClick : null }, __1.AVATAR_DISPLAY_SIZE[size], { rounded: rounded, shadow: true, centered: true, alt: "user-avatar" })) })) : ((0, jsx_runtime_1.jsx)("div", { "data-testid": "default-image", children: (0, jsx_runtime_1.jsx)(__1.AppImage, Object.assign({ src: defaultImg, onClick: onClick ? handleOnClick : null }, __1.AVATAR_DISPLAY_SIZE[size], { rounded: rounded, centered: true, alt: "avatar-default" })) }));
};
exports.default = AppBlobImage;
//# sourceMappingURL=app-blob-image.js.map