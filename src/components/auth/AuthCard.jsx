import { useEffect, useMemo, useRef, useState } from "react";
import { mockOtp, otpLength, otpResendSeconds } from "../../data/authData";
import Spinner from "./Spinner";

const STEP_PHONE = "phone";
const STEP_OTP = "otp";
const STEP_PROFILE = "profile";

function AuthCard() {
  const [step, setStep] = useState(STEP_PHONE);
  const [mobile, setMobile] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState(Array(otpLength).fill(""));
  const [timer, setTimer] = useState(otpResendSeconds);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const otpRefs = useRef([]);

  const maskedPhone = useMemo(() => {
    if (mobile.length < 10) return "+91 XXXXXXXX";
    return `+91 ${mobile.slice(0, 2)}XXXX${mobile.slice(-4)}`;
  }, [mobile]);

  useEffect(() => {
    if (step !== STEP_OTP || timer <= 0) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setTimer((current) => {
        if (current <= 1) {
          window.clearInterval(intervalId);
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [step, timer]);

  useEffect(() => {
    if (step === STEP_OTP && otpRefs.current[0]) {
      otpRefs.current[0].focus();
    }
  }, [step]);

  function validateMobileNumber(value) {
    return /^[6-9]\d{9}$/.test(value);
  }

  function startLoading(callback) {
    setLoading(true);
    setError("");
    window.setTimeout(() => {
      callback();
      setLoading(false);
    }, 900);
  }

  function handleSendOtp(event) {
    event.preventDefault();

    if (!validateMobileNumber(mobile)) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    startLoading(() => {
      setOtp(Array(otpLength).fill(""));
      setTimer(otpResendSeconds);
      setStep(STEP_OTP);
    });
  }

  function handleOtpChange(index, value) {
    const nextValue = value.replace(/\D/g, "").slice(-1);
    const nextOtp = [...otp];
    nextOtp[index] = nextValue;
    setOtp(nextOtp);
    setError("");

    if (nextValue && index < otpLength - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  }

  function handleOtpKeyDown(index, event) {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  }

  function handleOtpPaste(event) {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, otpLength);
    if (!pasted) return;

    event.preventDefault();
    const nextOtp = Array(otpLength).fill("");
    pasted.split("").forEach((digit, index) => {
      nextOtp[index] = digit;
    });
    setOtp(nextOtp);
    const lastIndex = Math.min(pasted.length - 1, otpLength - 1);
    otpRefs.current[lastIndex]?.focus();
    setError("");
  }

  function handleVerifyOtp(event) {
    event.preventDefault();

    if (timer === 0) {
      setError("OTP expired, resend");
      return;
    }

    const enteredOtp = otp.join("");
    if (enteredOtp.length !== otpLength) {
      setError("Please enter the 6-digit OTP");
      return;
    }

    startLoading(() => {
      if (enteredOtp !== mockOtp) {
        setError("Invalid OTP, try again");
        return;
      }

      setStep(STEP_PROFILE);
    });
  }

  function handleResendOtp() {
    if (timer > 0 || loading) return;

    startLoading(() => {
      setOtp(Array(otpLength).fill(""));
      setTimer(otpResendSeconds);
      setError("");
      otpRefs.current[0]?.focus();
    });
  }

  function handleContinue(event) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    startLoading(() => {
      window.location.hash = "dashboard";
    });
  }

  return (
    <div className="auth-step-panel w-full max-w-[430px] rounded-[1.75rem] bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/80 sm:p-6 lg:p-7">
      <div className="mb-6 flex flex-col gap-2.5 lg:mb-7">
        <div className="inline-flex w-fit items-center rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-600">
          {step === STEP_PHONE ? "Secure Login" : step === STEP_OTP ? "OTP Verification" : "Almost There"}
        </div>
        <h2 className="font-headline text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {step === STEP_PHONE ? "Login / Sign Up" : step === STEP_OTP ? "Verify OTP" : "Complete Your Profile"}
        </h2>
        <p className="text-sm leading-6 text-slate-500">
          {step === STEP_PHONE
            ? "Enter your mobile number to continue"
            : step === STEP_OTP
              ? `OTP sent to ${maskedPhone}`
              : "Enter your name to continue to your dashboard"}
        </p>
      </div>

      {step === STEP_PHONE ? (
        <form className="space-y-5" onSubmit={handleSendOtp}>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Mobile Number</label>
            <div className="flex items-center overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100">
              <span className="border-r border-slate-200 px-4 py-3.5 text-sm font-semibold text-slate-500">+91</span>
              <input
                className="w-full border-0 bg-transparent px-4 py-3.5 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0"
                inputMode="numeric"
                maxLength={10}
                placeholder="Enter mobile number"
                value={mobile}
                onChange={(event) => {
                  setMobile(event.target.value.replace(/\D/g, "").slice(0, 10));
                  setError("");
                }}
                disabled={loading}
              />
            </div>
          </div>

          {error ? <p className="text-sm font-medium text-red-500">{error}</p> : null}

          <button className="auth-primary-btn flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-500 px-5 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-white shadow-[0_16px_30px_rgba(59,130,246,0.22)] transition-all hover:-translate-y-0.5 hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70" disabled={loading} type="submit">
            {loading ? <Spinner /> : null}
            {loading ? "Sending OTP" : "Send OTP"}
          </button>
        </form>
      ) : null}

      {step === STEP_OTP ? (
        <form className="space-y-5" onSubmit={handleVerifyOtp}>
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-700">Enter OTP</label>
            <div className="flex items-center justify-between gap-2" onPaste={handleOtpPaste}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => {
                    otpRefs.current[index] = element;
                  }}
                  className="h-12 w-11 rounded-2xl border border-slate-200 bg-slate-50 text-center font-headline text-lg font-bold text-slate-900 transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 sm:h-14 sm:w-12 sm:text-xl"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(event) => handleOtpChange(index, event.target.value)}
                  onKeyDown={(event) => handleOtpKeyDown(index, event)}
                  disabled={loading}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-slate-500">
              {timer > 0 ? `Resend OTP in ${timer}s` : "Didn’t receive the OTP?"}
            </span>
            <button
              className="font-semibold text-blue-600 transition-colors hover:text-blue-700 disabled:cursor-not-allowed disabled:text-slate-400"
              disabled={timer > 0 || loading}
              type="button"
              onClick={handleResendOtp}
            >
              Resend OTP
            </button>
          </div>

          {error ? <p className="text-sm font-medium text-red-500">{error}</p> : null}

          <button className="auth-primary-btn flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-500 px-5 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-white shadow-[0_16px_30px_rgba(59,130,246,0.22)] transition-all hover:-translate-y-0.5 hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70" disabled={loading} type="submit">
            {loading ? <Spinner /> : null}
            {loading ? "Verifying" : "Verify & Continue"}
          </button>
        </form>
      ) : null}

      {step === STEP_PROFILE ? (
        <form className="space-y-5" onSubmit={handleContinue}>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Enter your name</label>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base font-medium text-slate-900 placeholder:text-slate-400 transition-all focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-100"
              placeholder="Your full name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError("");
              }}
              disabled={loading}
            />
          </div>

          {error ? <p className="text-sm font-medium text-red-500">{error}</p> : null}

          <button className="auth-primary-btn flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-500 px-5 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-white shadow-[0_16px_30px_rgba(59,130,246,0.22)] transition-all hover:-translate-y-0.5 hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70" disabled={loading} type="submit">
            {loading ? <Spinner /> : null}
            {loading ? "Loading" : "Continue to Dashboard"}
          </button>
        </form>
      ) : null}

      <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-400 lg:mt-7">
        We respect your privacy. No spam.
      </div>

      <p className="mt-3 text-center text-xs text-slate-400">
        Demo OTP: <span className="font-semibold text-slate-500">{mockOtp}</span>
      </p>
    </div>
  );
}

export default AuthCard;
