"use client";

import React from 'react';
import { useForm, FormProvider, SubmitHandler } from 'react-hook-form';
import Styles from "./conatct.module.css";

// Define form data type
type ContactFormData = {
  userName: string;
  userEmail: string;
  mobileNumber: string;
  propertyType: string;
  message: string;
};

// Error message component
const ErrorMessage = ({ error }: { error?: { message?: string } }) =>
  error ? <p className="text-red-500 text-sm mt-1">{error.message}</p> : null;

const ContactForm = () => {
  const methods = useForm<ContactFormData>({
    mode: "onTouched",
    defaultValues: {
      userName: '',
      userEmail: '',
      mobileNumber: '',
      propertyType: '',
      message: '',
    },
  });

  const {
    handleSubmit,
    formState: { errors },
    register,
  } = methods;

  // Correctly typed submit handler
  const onSubmit: SubmitHandler<ContactFormData> = (data) => {
    console.log("Form submitted:", data);
  };

  return (
    <div className={Styles.contactForm}>
      <div className={Styles.contactFormContent}>
        <div className={Styles.contactHeading}>Get in Touch</div>
        <p>Have queries? Simply fill in the form below and we will get in touch with you.</p>
      </div>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className={Styles.wrapper}>

            {/* Full Name */}
            <div className={Styles.inputGroup}>
              <div className="relative z-1">
                <label htmlFor="userName">Full Name</label>
                <input
                  type="text"
                  id="userName"
                  placeholder="Name"
                  className={Styles.inputField}
                  {...register("userName", { required: "Name is required" })}
                />
              </div>
              <ErrorMessage error={errors.userName} />
            </div>

            {/* Email */}
            <div className={Styles.inputGroup}>
              <div className="relative z-1">
                <label htmlFor="userEmail">Email Address</label>
                <input
                  type="email"
                  id="userEmail"
                  placeholder="Email"
                  className={Styles.inputField}
                  {...register("userEmail", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Enter a valid email",
                    },
                  })}
                />
              </div>
              <ErrorMessage error={errors.userEmail} />
            </div>

            {/* Phone Number */}
            <div className={Styles.inputGroup}>
              <div className="relative z-1">
                <label htmlFor="mobileNumber">Phone Number</label>
                <input
                  type="tel"
                  id="mobileNumber"
                  placeholder="Mobile Number"
                  className={Styles.inputField}
                  {...register("mobileNumber", {
                    required: "Mobile number is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Enter a valid 10-digit mobile number",
                    },
                  })}
                />
              </div>
              <ErrorMessage error={errors.mobileNumber} />
            </div>

            {/* Property Type */}
            <div className={Styles.inputGroup}>
              <div className="relative z-1">
                <label htmlFor="propertyType">Property Type</label>
                <input
                  type="text"
                  id="propertyType"
                  placeholder="Property Type"
                  className={Styles.inputField}
                  {...register("propertyType", { required: "Property type is required" })}
                />
              </div>
              <ErrorMessage error={errors.propertyType} />
            </div>

            {/* Message */}
            <div className={Styles.inputGroup}>
              <div className="relative z-1">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  className={Styles.inputField}
                  {...register("message", { required: "Message is required" })}
                  placeholder="Message"
                ></textarea>
              </div>
              <ErrorMessage error={errors.message} />
            </div>

            {/* Submit Button */}
            <div className={Styles.buttonGroup}>
              <div className="mt-[8px]">
                <button type="submit" className={Styles.submitButton}>
                  Submit
                </button>
              </div>
            </div>

          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default ContactForm;
