"use client";
import React, { useState } from "react";
import { Search, ArrowLeft } from "lucide-react";
import ReactCountryFlag from "react-country-flag";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Currency {
  id: number;
  symbol: string;
  name: string;
  network: string;
  color: string;
}

interface CountryCode {
  code: string;
  flag: string;
  country: string;
}
interface RecipientDetailsProps {
  selectedCurrency: Currency | null;
  onBack: () => void;
}
interface FormData {
  email: string;
  countryCode: string;
  phone: string;
}

interface FormErrors {
  email?: string;
  phone?: string;
}

interface TouchedFields {
  email?: boolean;
  phone?: boolean;
}

const countryCodes: CountryCode[] = [
  { code: "+234", flag: "NG", country: "Nigeria" },
  { code: "+1", flag: "US", country: "USA" },
  { code: "+44", flag: "GB", country: "UK" },
  { code: "+91", flag: "IN", country: "India" },
];

const RecipientDetails: React.FC<RecipientDetailsProps> = ({
  selectedCurrency,
  onBack,
}) => {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    countryCode: "+234",
    phone: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showCountryDropdown, setShowCountryDropdown] =
    useState<boolean>(false);
  const [touched, setTouched] = useState<TouchedFields>({});
  const router = useRouter()

  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const cleaned = phone.replace(/\D/g, "");
    return cleaned.length >= 10;
  };

  const handleBlur = (field: keyof TouchedFields) => {
    setTouched({ ...touched, [field]: true });
    validateField(field);
  };

  const validateField = (field: keyof FormErrors) => {
    const newErrors: FormErrors = { ...errors };

    if (field === "email") {
      if (!formData.email && touched.email) {
        newErrors.email = "Email is required";
      } else if (formData.email && !validateEmail(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      } else {
        delete newErrors.email;
      }
    }

    if (field === "phone") {
      if (!formData.phone && touched.phone) {
        newErrors.phone = "Phone number is required";
      } else if (formData.phone && !validatePhone(formData.phone)) {
        newErrors.phone =
          "Please enter a valid phone number (at least 10 digits)";
      } else {
        delete newErrors.phone;
      }
    }

    setErrors(newErrors);
  };

  const handleSubmit = () => {
    const newErrors: FormErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone =
        "Please enter a valid phone number (at least 10 digits)";
    }

    setErrors(newErrors);
    setTouched({ email: true, phone: true });

    if (Object.keys(newErrors).length === 0) {
      alert(
        "✅ Form submitted successfully!\n\nRecipient Details:\n" +
          `Email: ${formData.email}\n` +
          `Phone: ${formData.countryCode} ${formData.phone}`
      );
    }
  };

  const handlePhoneChange = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    let formatted = cleaned;

    if (cleaned.length > 3 && cleaned.length <= 6) {
      formatted = `${cleaned.slice(0, 3)} - ${cleaned.slice(3)}`;
    } else if (cleaned.length > 6) {
      formatted = `${cleaned.slice(0, 3)} - ${cleaned.slice(
        3,
        6
      )} - ${cleaned.slice(6, 11)}`;
    }

    setFormData({ ...formData, phone: formatted });
    if (touched.phone) validateField("phone");
  };

  const selectedCountry = countryCodes.find(
    (c) => c.code === formData.countryCode
  );


  const handleBack = () => {
    router.push('/')
  }
 

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-6">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={handleBack }
            className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
          
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="flex-1 text-center text-xl font-semibold pr-10">
            Recipient details
          </h1>
        </div>

        {/* Email Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recipient email
          </label>
          <input
            type="email"
            placeholder="Enter recipient email"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (touched.email) validateField("email");
            }}
            onBlur={() => handleBlur("email")}
            className={`w-full px-4 py-3.5 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
              errors.email
                ? "border-red-500 focus:ring-red-200"
                : "border-gray-200 focus:ring-teal-200 focus:border-teal-500"
            }`}
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone Number Input */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recipient phone number
          </label>
          <div className="flex gap-2">
            {/* Country Code Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                className="flex items-center gap-2 px-3 py-3.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-200"
              >
                <span className=" flex items-center gap-2">
                  <span className="font-medium text-gray-700">
                  {formData.countryCode}
                </span>
                  <ReactCountryFlag
                           countryCode={selectedCountry?.flag || "NG"}
                            svg
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "50%",
                            }}
                         
                          />
                </span>
                
                <svg
                  className={`w-4 h-4 text-gray-500 transition-transform ${
                    showCountryDropdown ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showCountryDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowCountryDropdown(false)}
                  />
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
                    {countryCodes.map((country) => (
                      <button
                        key={country.code}
                        type="button"
                        onClick={() => {
                          setFormData({
                            ...formData,
                            countryCode: country.code,
                          });
                          setShowCountryDropdown(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left transition-colors"
                      >
                        {/* <span className="text-2xl">{country.flag}</span> */}
                        <span className="font-medium text-gray-700  flex items-center gap-2">
                          {country.code}
                          <ReactCountryFlag
                            countryCode={country.flag}
                            svg
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "50%",
                              display: "flex",
                              flexDirection: "row",
                               alignItems: "center",
                             
                            }}
                            
                          />
                        </span>
                        <span className="text-sm text-gray-500">
                          {country.country}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Phone Input */}
            <input
              type="tel"
              placeholder="000 - 000 - 00000"
              value={formData.phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              onBlur={() => handleBlur("phone")}
              className={`flex-1 px-4 py-3.5 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                errors.phone
                  ? "border-red-500 focus:ring-red-200"
                  : "border-gray-200 focus:ring-teal-200 focus:border-teal-500"
              }`}
            />
          </div>
          {errors.phone && (
            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {errors.phone}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="cursor-pointer w-full bg-[#013941] text-white py-4 rounded-xl font-semibold hover:bg-teal-800 transition-colors shadow-lg shadow-teal-700/20 hover:shadow-xl"
        >
          Next
        </button>

        {/* Info Text */}
        <p className="mt-6 text-xs text-gray-500 text-center leading-relaxed">
          We'll use this information to notify the recipient about the
          transaction
        </p>
      </div>
    </div>
  );
};

export default RecipientDetails;
