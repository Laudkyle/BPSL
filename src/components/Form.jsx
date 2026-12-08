import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import FileUpload from "./FileUpload";
import { applicationMail } from "../Api";
import { toast } from "react-toastify";
import { cleanText, isValidEmail, isValidPhone, safeUrl } from "../utils/security";

export default function ApplicationForm({ career }) {
  const [file, setFile] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const recaptchaRef = useRef(null);

  const resetRecaptcha = () => {
    setRecaptchaToken(null);
    recaptchaRef.current?.reset();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (submitting) return;

    if (!name.trim() || !phone || !email || !fileUrl) {
      toast.error("Please fill all fields and upload your file");
      return;
    }
    if (!isValidEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!isValidPhone(phone)) {
      toast.error("Please enter a valid phone number");
      return;
    }
    if (safeUrl(fileUrl) === "#") {
      toast.error("Please upload your file again");
      return;
    }
    if (!recaptchaToken) {
      toast.error("Please confirm that you are not a robot");
      return;
    }

    const formData = {
      name: cleanText(name, 100),
      phone: cleanText(phone, 20),
      email: cleanText(email, 254),
      fileUrl,
      career,
      recaptchaToken,
    };

    setSubmitting(true);
    try {
      await applicationMail(formData);
      toast.success("Application submitted successfully!");

      // Reset form
      setName("");
      setPhone("");
      setEmail("");
      setFile(null);
      setFileUrl("");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong, please try again."
      );
    } finally {
      // reCAPTCHA tokens can only be used once
      resetRecaptcha();
      setSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center bg-white px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
          <div className="w-full sm:w-1/2">
            <label className="block text-sm font-medium text-purple-100 mb-1">
              Your name *
            </label>
            <input
              type="text"
              placeholder="Full name"
              maxLength={100}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-purple-100 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>
          <div className="w-full sm:w-1/2">
            <label className="block text-sm font-medium text-purple-100 mb-1">
              Phone number *
            </label>
            <input
              type="tel"
              placeholder="(xxx) xxxx xxx"
              maxLength={20}
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-purple-100 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-purple-100 mb-1">
            Email address *
          </label>
          <input
            type="email"
            placeholder="name@example.com"
            maxLength={254}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-purple-100 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <FileUpload file={file} setFile={setFile} setFileUrl={setFileUrl} />

        <ReCAPTCHA
          ref={recaptchaRef}
          sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
          onChange={setRecaptchaToken}
          onExpired={() => setRecaptchaToken(null)}
          onErrored={() => setRecaptchaToken(null)}
        />

        <div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-purple-100 hover:bg-purple-100 text-white font-semibold py-3 px-4 rounded-md"
          >
            {submitting ? "Submitting..." : "Submit Application"}
          </button>
        </div>
      </form>
    </div>
  );
}
