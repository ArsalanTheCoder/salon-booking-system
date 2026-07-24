export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhone(phone) {
  // Checks if phone number is numbers and between 10 to 15 digits
  const cleanPhone = phone.replace(/[\s()-]/g, "");
  const phoneRegex = /^\+?[0-9]{10,15}$/;
  return phoneRegex.test(cleanPhone);
}

export function validateBookingForm(formData) {
  const errors = {};

  if (!formData.name || formData.name.trim() === "") {
    errors.name = "Full Name is required.";
  }

  if (!formData.email || formData.email.trim() === "") {
    errors.email = "Email Address is required.";
  } else if (!validateEmail(formData.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!formData.phone || formData.phone.trim() === "") {
    errors.phone = "Phone Number is required.";
  } else if (!validatePhone(formData.phone)) {
    errors.phone = "Please enter a valid phone number (10-15 digits).";
  }

  if (!formData.service || formData.service === "") {
    errors.service = "Please select a service.";
  }

  if (!formData.date || formData.date === "") {
    errors.date = "Preferred Date is required.";
  } else {
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      errors.date = "Date cannot be in the past.";
    }
  }

  if (!formData.time || formData.time === "") {
    errors.time = "Preferred Time is required.";
  }

  return errors;
}

export function validateContactForm(formData) {
  const errors = {};

  if (!formData.name || formData.name.trim() === "") {
    errors.name = "Full Name is required.";
  }

  if (!formData.email || formData.email.trim() === "") {
    errors.email = "Email Address is required.";
  } else if (!validateEmail(formData.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!formData.subject || formData.subject.trim() === "") {
    errors.subject = "Subject is required.";
  }

  if (!formData.message || formData.message.trim() === "") {
    errors.message = "Message is required.";
  } else if (formData.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters long.";
  }

  return errors;
}
