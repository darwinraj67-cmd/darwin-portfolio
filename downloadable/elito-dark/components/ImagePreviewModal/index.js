import React from 'react';
import { Dialog } from '@mui/material';

/**
 * Reusable lightbox modal for inspecting certificates and campaign screenshots.
 */
const ImagePreviewModal = ({
    open,
    onClose,
    eyebrow,
    title,
    imageSrc,
    imageAlt,
    maxWidth = 'md',
    caption,
}) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            className="dm-case-modal"
            maxWidth={maxWidth}
            fullWidth
            aria-labelledby="preview-dialog-title"
        >
            {open && (
                <div className="dm-modal-inner">
                    <button
                        type="button"
                        className="dm-modal-close"
                        onClick={onClose}
                        aria-label="Close image preview"
                    >
                        <i className="fa fa-close" aria-hidden="true" />
                    </button>
                    <div className="dm-section-header mb-3">
                        {eyebrow && <span className="dm-eyebrow">{eyebrow}</span>}
                        <h2 id="preview-dialog-title" style={{ fontSize: '24px' }}>
                            {title}
                        </h2>
                    </div>
                    <div className="dm-cert-modal-frame">
                        <img src={imageSrc} alt={imageAlt} />
                    </div>
                    {caption && (
                        <p style={{ fontSize: '14px', color: '#94A3B8', marginTop: '14px', marginBottom: 0 }}>
                            {caption}
                        </p>
                    )}
                </div>
            )}
        </Dialog>
    );
};

export default ImagePreviewModal;
