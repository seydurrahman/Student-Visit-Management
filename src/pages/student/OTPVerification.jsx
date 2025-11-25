import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { otpService } from "../../services/otpService";
import { visitService } from "../../services/visitService";
import { ticketService } from "../../services/ticketService";

const OTPVerification = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobile, setMobile] = useState("");
  const [timeLeft, setTimeLeft] = useState(600);
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  useEffect(() => {
    const tempData = JSON.parse(localStorage.getItem("tempVisitData") || "{}");
    if (!tempData.mobile) {
      navigate("/");
      return;
    }
    setMobile(tempData.mobile);

    const timer = setInterval(() => {
      setTimeLeft((time) => {
        if (time <= 1) {
          clearInterval(timer);
          return 0;
        }
        return time - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const otpString = otp.join("");

    if (otpString.length !== 6) {
      setError("Please enter complete 6-digit OTP");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = otpService.verifyOTP(mobile, otpString);

      if (result.success) {
        const tempData = JSON.parse(
          localStorage.getItem("tempVisitData") || "{}"
        );
        const ticketNo = ticketService.generateTicketId();
        const visitTime = ticketService.formatVisitTime();

        const visitData = {
          ...tempData,
          ticketNo,
          visitTime,
          status: "verified",
        };

        const visit = visitService.createVisit(visitData);
        localStorage.removeItem("tempVisitData");
        navigate("/ticket", { state: { visit } });
      } else {
        setError(result.message);
      }
    } catch (error) {
      setError("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = () => {
    otpService.generateOTP(mobile);
    setTimeLeft(600);
    setOtp(["", "", "", "", "", ""]);
    setError("");
    inputRefs.current[0].focus();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <Card className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              OTP Verification
            </h1>
            <p className="text-gray-600">
              Enter the 6-digit OTP sent to {mobile}
            </p>
          </div>

          <form onSubmit={handleVerify}>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Enter OTP
              </label>
              <div className="flex justify-between space-x-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ))}
              </div>
            </div>

            <div className="mb-6 text-center">
              <p className="text-sm text-gray-600">
                Time remaining:{" "}
                <span
                  className={`font-semibold ${
                    timeLeft < 60 ? "text-red-600" : "text-gray-900"
                  }`}
                >
                  {formatTime(timeLeft)}
                </span>
              </p>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="large"
              loading={loading}
              className="w-full mb-4"
            >
              Verify OTP
            </Button>

            <Button
              type="button"
              variant="secondary"
              onClick={handleResendOTP}
              disabled={timeLeft > 0}
              className="w-full"
            >
              Resend OTP {timeLeft > 0 && `(${formatTime(timeLeft)})`}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-700 text-center">
              💡 For demo purposes, check the browser console for the OTP
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OTPVerification;
