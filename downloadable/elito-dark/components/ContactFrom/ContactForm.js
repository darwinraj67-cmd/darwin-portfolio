import React, { useState } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { contactData } from '../../data/portfolioData';

const ContactForm = () => {
    const [forms, setForms] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [, forceUpdate] = useState(0);

    const [validator] = useState(
        () =>
            new SimpleReactValidator({
                className: 'errorMessage',
            })
    );

    const changeHandler = (e) => {
        setSubmitted(false);
        setForms({ ...forms, [e.target.name]: e.target.value });
        if (validator.allValid()) {
            validator.hideMessages();
        }
    };

    const submitHandler = (e) => {
        e.preventDefault();
        if (validator.allValid()) {
            validator.hideMessages();
            setForms({
                name: '',
                email: '',
                subject: '',
                message: '',
            });
            setSubmitted(true);
        } else {
            validator.showMessages();
            forceUpdate((n) => n + 1);
        }
    };

    return (
        <form onSubmit={submitHandler} className="dm-form-modern" noValidate>
            <div className="row g-3">
                <div className="col-md-6 col-12">
                    <div className="dm-field-group">
                        <label htmlFor="contact-name">Your Name</label>
                        <input
                            id="contact-name"
                            value={forms.name}
                            type="text"
                            name="name"
                            onBlur={changeHandler}
                            onChange={changeHandler}
                            placeholder="Jane Doe"
                        />
                        {validator.message('name', forms.name, 'required|alpha_space')}
                    </div>
                </div>

                <div className="col-md-6 col-12">
                    <div className="dm-field-group">
                        <label htmlFor="contact-email">Email Address</label>
                        <input
                            id="contact-email"
                            value={forms.email}
                            type="email"
                            name="email"
                            onBlur={changeHandler}
                            onChange={changeHandler}
                            placeholder="jane@company.com"
                        />
                        {validator.message('email', forms.email, 'required|email')}
                    </div>
                </div>

                <div className="col-12">
                    <div className="dm-field-group">
                        <label htmlFor="contact-subject">Area of Interest</label>
                        <select
                            id="contact-subject"
                            onBlur={changeHandler}
                            onChange={changeHandler}
                            value={forms.subject}
                            name="subject"
                        >
                            <option value="">Select a topic or service</option>
                            {contactData.serviceOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                        {validator.message('subject', forms.subject, 'required')}
                    </div>
                </div>

                <div className="col-12">
                    <div className="dm-field-group">
                        <label htmlFor="contact-message">Project Details or Message</label>
                        <textarea
                            id="contact-message"
                            onBlur={changeHandler}
                            onChange={changeHandler}
                            value={forms.message}
                            name="message"
                            placeholder="Tell me about your business goals, campaign timeline, or role..."
                        />
                        {validator.message('message', forms.message, 'required')}
                    </div>
                </div>
            </div>

            <div className="mt-2">
                <button type="submit" className="dm-btn-primary w-100">
                    <span>Send Message</span>
                    <i className="ti-arrow-right" aria-hidden="true" />
                </button>
            </div>

            {submitted && (
                <div className="dm-form-success" role="status">
                    Thank you for reaching out. Your message details have been validated—connect a form
                    endpoint (such as Formspree, EmailJS, or a Next.js API route) to deliver submissions
                    directly to your inbox.
                </div>
            )}
        </form>
    );
};

export default ContactForm;
