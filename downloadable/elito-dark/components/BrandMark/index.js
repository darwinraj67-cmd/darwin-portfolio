import React from 'react';
import { profileData } from '../../data/portfolioData';

/**
 * Renders the brand avatar logo mark with an initials fallback.
 */
const BrandMark = () => {
    const initials = profileData.brandName
        ? profileData.brandName.slice(0, 2).toUpperCase()
        : 'DM';

    return (
        <span className="dm-brand-mark" aria-hidden={!profileData.brandLogo}>
            {profileData.brandLogo ? (
                <img
                    src={profileData.brandLogo}
                    alt={`${profileData.brandName} logo`}
                />
            ) : (
                initials
            )}
        </span>
    );
};

export default BrandMark;
