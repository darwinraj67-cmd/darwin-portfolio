import React from 'react';
import ContactForm from '../ContactFrom/ContactForm';
import { contactData } from '../../data/portfolioData';

const ContactArea = () => {
    return (
        <section className="dm-section dm-section--alt" id="contact">
            <div className="container">
                <div className="dm-section-header dm-section-header--center">
                    <span className="dm-eyebrow">{contactData.eyebrow}</span>
                    <h2>{contactData.heading}</h2>
                    <p>{contactData.subheading}</p>
                </div>

                <div className="dm-contact-wrapper">
                    <div className="dm-contact-card">
                        <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '10px' }}>
                            Direct Contact
                        </h3>
                        <p style={{ fontSize: '14.5px', color: '#94A3B8', marginBottom: 0 }}>
                            Prefer email or social? Reach out directly using the channels below or
                            submit the project inquiry form.
                        </p>

                        <div className="dm-contact-info-list">
                            <div className="dm-contact-info-item">
                                <div className="icon-wrap" aria-hidden="true">
                                    <i className="fi flaticon-mail" />
                                </div>
                                <div>
                                    <span className="label">Email</span>
                                    <span className="value">{contactData.email}</span>
                                </div>
                            </div>

                            <div className="dm-contact-info-item">
                                <div className="icon-wrap" aria-hidden="true">
                                    <i className="fi flaticon-phone-call" />
                                </div>
                                <div>
                                    <span className="label">Phone</span>
                                    <span className="value">{contactData.phone}</span>
                                </div>
                            </div>

                            <div className="dm-contact-info-item">
                                <div className="icon-wrap" aria-hidden="true">
                                    <i className="fi flaticon-location" />
                                </div>
                                <div>
                                    <span className="label">Location</span>
                                    <span className="value">{contactData.location}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <p
                                style={{
                                    fontSize: '12.5px',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.08em',
                                    color: '#94A3B8',
                                    marginBottom: '12px',
                                }}
                            >
                                Connect Online
                            </p>
                            <div className="dm-social-row">
                                {contactData.socials.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <i className={social.iconClass} aria-hidden="true" />
                                        <span>{social.name}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="dm-contact-form-card">
                        <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px' }}>
                            Send a Message
                        </h3>
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactArea;
