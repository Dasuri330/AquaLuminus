import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import FishBackgroundForSignup from "./FishBackgroundForSignup";

interface FormData {
  First_Name: string;
  Middle_Name: string;
  Last_Name: string;
  Email: string;
  Password: string;
  Confirm_Password: string;
  Role: string;
}

interface FormErrors {
  [key: string]: string;
}

interface ModalState {
  show: boolean;
  type: "success" | "error";
  title: string;
  message: string;
}

// 🔹 Updated Role Options
const ROLE_OPTIONS = [
  { value: "", label: "Select a role" },
  { value: "administrator", label: "Administrator" },
  { value: "operator", label: "Operator" },
  { value: "maintenance", label: "Maintenance" },
  { value: "viewer", label: "Viewer" },
];


export default function Signup() {
  const [form, setForm] = useState<FormData>({
    First_Name: "",
    Middle_Name: "",
    Last_Name: "",
    Email: "",
    Password: "",
    Confirm_Password: "",
    Role: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [modal, setModal] = useState<ModalState>({
    show: false,
    type: "success",
    title: "",
    message: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.First_Name.trim())
      newErrors.First_Name = "First name is required";
    if (!form.Last_Name.trim()) newErrors.Last_Name = "Last name is required";
    if (!form.Email.trim()) newErrors.Email = "Email is required";
    if (!form.Password) newErrors.Password = "Password is required";
    if (!form.Confirm_Password)
      newErrors.Confirm_Password = "Please confirm your password";
    if (!form.Role) newErrors.Role = "Please select a role";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (form.Email && !emailRegex.test(form.Email))
      newErrors.Email = "Please enter a valid email";

    if (form.Password && form.Password.length < 6)
      newErrors.Password = "Password must be at least 6 characters";

    if (form.Password !== form.Confirm_Password)
      newErrors.Confirm_Password = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showModal = (
    type: "success" | "error",
    title: string,
    message: string
  ) => {
    setModal({ show: true, type, title, message });
  };

  const closeModal = () => {
    setModal({ show: false, type: "success", title: "", message: "" });
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      showModal(
        "error",
        "Validation Error",
        "Please fix the errors in the form before submitting."
      );
      return;
    }

    setIsLoading(true);

    try {
      const requestBody = {
        First_Name: form.First_Name.trim(),
        Middle_Name: form.Middle_Name.trim(),
        Last_Name: form.Last_Name.trim(),
        Email: form.Email.trim().toLowerCase(),
        Password: form.Password,
        Confirm_Password: form.Confirm_Password,
        Role: form.Role,
      };

      // Real API call for account creation + email verification
      const response = await fetch("http://localhost:5000/sign_up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (response.ok) {
        // Success - show activation email sent message
        showModal(
          "success",
          "Activation Link Sent!",
          `We've sent an activation link to ${form.Email}. Please check your email and click the link to activate your account.`
        );

        // Clear form after successful submission
        setForm({
          First_Name: "",
          Middle_Name: "",
          Last_Name: "",
          Email: "",
          Password: "",
          Confirm_Password: "",
          Role: "",
        });
      } else {
        // Handle specific error cases
        const errorMessage = data.message || "Failed to send activation link.";
        showModal("error", "Signup Failed", errorMessage);
      }
    } catch (error) {
      showModal("error", "Network Error", "Unable to connect to the server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-blue-900 via-blue-500 to-blue-300 overflow-hidden">
      {/* Fish Background */}
      <FishBackgroundForSignup />

      {/* Signup Form */}
      <div className="relative z-10 w-full max-w-3xl bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
        {/* Logo */}
        <div className="flex justify-center mb-4 -mt-4">
          <img
            src="/AquaLuminus.png"
            alt="Logo"
            className="max-h-40 max-w-40 object-contain"
          />
        </div>

        <h2 className="text-2xl font-bold text-center mb-6 text-black-800">
          Sign Up
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-Black-700">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              name="First_Name"
              type="text"
              placeholder="First Name"
              value={form.First_Name}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                errors.First_Name
                  ? "border-red-300 focus:ring-red-500"
                  : "border-Black-300 focus:ring-blue-500"
              }`}
              disabled={isLoading}
            />
            {errors.First_Name && (
              <p className="text-red-500 text-xs mt-1">{errors.First_Name}</p>
            )}
          </div>

          {/* Middle Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-Black-700">
              Middle Name
            </label>
            <input
              name="Middle_Name"
              type="text"
              placeholder="Middle Name"
              value={form.Middle_Name}
              onChange={handleChange}
              className="w-full p-3 border border-Black-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-Black-700">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              name="Last_Name"
              type="text"
              placeholder="Last Name"
              value={form.Last_Name}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                errors.Last_Name
                  ? "border-red-300 focus:ring-red-500"
                  : "border-Black-300 focus:ring-blue-500"
              }`}
              disabled={isLoading}
            />
            {errors.Last_Name && (
              <p className="text-red-500 text-xs mt-1">{errors.Last_Name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm font-medium text-Black-700">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              name="Email"
              type="email"
              placeholder="Email"
              value={form.Email}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                errors.Email
                  ? "border-red-300 focus:ring-red-500"
                  : "border-Black-300 focus:ring-blue-500"
              }`}
              disabled={isLoading}
            />
            {errors.Email && (
              <p className="text-red-500 text-xs mt-1">{errors.Email}</p>
            )}
          </div>

          {/* Role */}
          <div className="col-span-1 md:col-span-2">
            <label className="block mb-1 text-sm font-medium text-Black-700">
              Role <span className="text-red-500">*</span>
            </label>
            <select
              name="Role"
              value={form.Role}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                errors.Role
                  ? "border-red-300 focus:ring-red-500"
                  : "border-Black-300 focus:ring-blue-500"
              }`}
              disabled={isLoading}
            >
              {ROLE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.Role && (
              <p className="text-red-500 text-xs mt-1">{errors.Role}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-Black-700">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              name="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.Password}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                errors.Password
                  ? "border-red-300 focus:ring-red-500"
                  : "border-Black-300 focus:ring-blue-500"
              }`}
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[calc(50%+12px)] transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </button>
            {errors.Password && (
              <p className="text-red-500 text-xs mt-1">{errors.Password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-Black-700">
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <input
              name="Confirm_Password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={form.Confirm_Password}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                errors.Confirm_Password
                  ? "border-red-300 focus:ring-red-500"
                  : "border-black-300 focus:ring-blue-500"
              }`}
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-[calc(50%+12px)] transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              <FontAwesomeIcon
                icon={showConfirmPassword ? faEyeSlash : faEye}
              />
            </button>
            {errors.Confirm_Password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.Confirm_Password}
              </p>
            )}
          </div>

          {/* Submit */}
          <div className="col-span-1 md:col-span-2">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-all transform hover:scale-105 disabled:transform-none font-medium"
            >
              {isLoading
                ? "Sending activation link..."
                : "Send activation link"}
            </button>
          </div>
        </div>

        <p className="text-center text-sm mt-4 text-black-600">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-blue-600 hover:underline font-medium"
          >
            Login
          </a>
        </p>
      </div>

      {/* Modal */}
      {modal.show && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 animate-fadeIn"
          style={{
            background: "rgba(30, 64, 175, 0.8)",
            backdropFilter: "blur(4px)",
          }}
        >
          <div className="bg-white rounded-2xl p-6 max-w-md mx-4 text-center shadow-xl transform transition-all animate-modalSlideIn">
            <div className="mb-4">
              {modal.type === "success" ? (
                <div className="w-16 h-16 bg-green-100 rounded-full mx-auto flex items-center justify-center animate-pulse">
                  <svg
                    className="w-8 h-8 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                </div>
              ) : (
                <div className="w-16 h-16 bg-red-100 rounded-full mx-auto flex items-center justify-center animate-pulse">
                  <svg
                    className="w-8 h-8 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    ></path>
                  </svg>
                </div>
              )}
            </div>
            <h3
              className={`text-xl font-bold mb-3 ${
                modal.type === "success" ? "text-green-700" : "text-red-700"
              }`}
            >
              {modal.title}
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              {modal.message}
            </p>
            <button
              onClick={closeModal}
              className={`px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105 ${
                modal.type === "success"
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-red-600 text-white hover:bg-red-700"
              }`}
            >
              {modal.type === "success" ? "Continue" : "Try Again"}
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modalSlideIn { from { opacity: 0; transform: translateY(-20px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .animate-modalSlideIn { animation: modalSlideIn 0.3s ease-out; }
      `}</style>
    </div>
  );
}