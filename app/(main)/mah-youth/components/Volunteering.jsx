"use client";

import React, { useState } from "react";
import Swal from "sweetalert2";

const Volunteering = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,

          // same service as contact page
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          number: formData.phone,
          age: formData.age,
          gender: formData.gender,
          subject: "Volunteering Application",
          message: `
Volunteering Application:

Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}
Age: ${formData.age}
Gender: ${formData.gender}
          `,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          age: "",
          gender: "",
        });

        Swal.fire({
          title: "Success!",
          text: "Your volunteering application has been sent.",
          icon: "success",
          confirmButtonColor: "#000",
        });
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: err.message,
        icon: "error",
        confirmButtonColor: "#000",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center px-4">
      <div className="max-w-3xl w-full bg-white shadow-2xl border border-black/10 rounded-2xl p-8 md:p-12 space-y-8">

        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold">
            Volunteering Opportunities
          </h1>
          <p className="text-gray-600 text-lg">
            Join us in making a difference!
          </p>
        </div>

        {/* Info */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-gray-700 leading-relaxed">
          <p>
            We are currently building a volunteering app to track your hours and register for programs and events.
          </p>
          <p className="mt-3">
            In the meantime, submit your information and we&apos;ll reach out with available opportunities.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="px-4 py-3 border border-gray-300 rounded-lg"
              placeholder="First Name"
              required
            />

            <input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="px-4 py-3 border border-gray-300 rounded-lg"
              placeholder="Last Name"
              required
            />

            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="px-4 py-3 border border-gray-300 rounded-lg"
              placeholder="Email"
              required
            />

            <input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className="px-4 py-3 border border-gray-300 rounded-lg"
              placeholder="Phone Number"
              required
            />

            <input
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              className="px-4 py-3 border border-gray-300 rounded-lg"
              placeholder="Age"
              required
            />

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                Gender
              </label>

              <div className="flex gap-8">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    onChange={handleChange}
                    required
                  />
                  Male
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    onChange={handleChange}
                  />
                  Female
                </label>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-black/80 transition"
            >
              {isSubmitting ? "Submitting..." : "Submit Information"}
            </button>
          </div>
        </form>

        {submitted && (
          <p className="text-center text-green-600 font-medium">
            Submitted successfully — we&apos;ll get back to you soon.
          </p>
        )}

      </div>
    </div>
  );
};

export default Volunteering;