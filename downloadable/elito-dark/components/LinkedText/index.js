import React from 'react';

const SLA_INSTITUTE_URL = 'https://www.slainstitute.com/digital-marketing-course-in-chennai/';

/**
 * Renders text with any occurrence of the target phrase linked as an external backlink.
 */
const LinkedText = ({ text, phrase = 'SLA Institute', href = SLA_INSTITUTE_URL }) => {
    if (!text || !text.includes(phrase)) {
        return text;
    }

    const parts = text.split(phrase);

    return parts.map((part, idx) => (
        <React.Fragment key={idx}>
            {part}
            {idx < parts.length - 1 && (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dm-inline-backlink"
                >
                    {phrase}
                </a>
            )}
        </React.Fragment>
    ));
};

export default LinkedText;
