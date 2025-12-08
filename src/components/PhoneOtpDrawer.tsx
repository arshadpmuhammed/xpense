"use client";

import { useState, useEffect, useCallback } from "react";
import { X, Phone, MessageSquare } from "lucide-react";
import { usePhoneLoginMutation, useVerifyOtpMutation } from "@/lib/api/authApi";

interface User {
  id: string;
  username: string;
  phoneNumber: string;
  isAdmin: boolean;
  joinedDate: string;
}

interface PhoneOtpDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

export default function PhoneOtpDrawer({
  isOpen,
  onClose,
  onLogin,
}: PhoneOtpDrawerProps) {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [username, setUsername] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [requestId, setRequestId] = useState("");
  const [timer, setTimer] = useState(60);

  const [phoneLogin, { isLoading: isPhoneLoading }] = usePhoneLoginMutation();
  const [verifyOtp, { isLoading: isOtpLoading }] = useVerifyOtpMutation();

  // Optimized timer with cleanup
  useEffect(() => {
    if (step !== "otp" || timer <= 0) return;
    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [step, timer]);

  const resetForm = useCallback(() => {
    setStep("phone");
    setUsername("");
    setPhoneNumber("");
    setOtp("");
    setRequestId("");
    setTimer(60);
  }, []);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !phoneNumber.trim()) return;

    try {
      const response = await phoneLogin({ phoneNumber }).unwrap();
      if (response.success) {
        setRequestId(response.requestId);
        setStep("otp");
        setTimer(60);
      }
    } catch (error: unknown) {
      const errorMessage =
        error && typeof error === "object" && "data" in error
          ? (error as { data?: { error?: { message?: string } } }).data?.error
              ?.message
          : "Failed to send OTP";
      alert(errorMessage);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 4) return;

    try {
      const response = await verifyOtp({
        phoneNumber,
        otp,
        username: username.trim(),
        requestId,
      }).unwrap();

      if (response.success) {
        // Store auth data efficiently
        const authData = {
          authToken: response.token,
          userName: response.user.username,
          userPhone: response.user.phoneNumber,
          userId: response.user.id,
          isAdmin: response.user.isAdmin.toString(),
        };

        Object.entries(authData).forEach(([key, value]) =>
          localStorage.setItem(key, value)
        );

        onLogin(response.user);
        resetForm();
        onClose();
      }
    } catch (error: unknown) {
      const errorMessage =
        error && typeof error === "object" && "data" in error
          ? (error as { data?: { error?: { message?: string } } }).data?.error
              ?.message
          : "Invalid OTP";
      alert(errorMessage);
    }
  };

  const handleResendOtp = async () => {
    try {
      const response = await phoneLogin({ phoneNumber }).unwrap();
      if (response.success) {
        setRequestId(response.requestId);
        setTimer(60);
        setOtp("");
      }
    } catch (error: unknown) {
      const errorMessage =
        error && typeof error === "object" && "data" in error
          ? (error as { data?: { error?: { message?: string } } }).data?.error
              ?.message
          : "Failed to resend OTP";
      alert(errorMessage);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-t-3xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            {step === "phone" ? (
              <Phone className="w-6 h-6 text-blue-600" />
            ) : (
              <MessageSquare className="w-6 h-6 text-blue-600" />
            )}
            <h2 className="text-xl font-semibold">
              {step === "phone" ? "Login with Phone" : "Verify OTP"}
            </h2>
          </div>
          <button
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === "phone" ? (
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
              disabled={isPhoneLoading}
            />
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+1234567890"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
              disabled={isPhoneLoading}
            />
            <button
              type="submit"
              disabled={isPhoneLoading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50"
            >
              {isPhoneLoading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <p className="text-center text-gray-600 mb-4">
              OTP sent to <span className="font-medium">{phoneNumber}</span>
            </p>
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <input
                type="text"
                value={otp}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  if (value.length <= 4) setOtp(value);
                }}
                placeholder="• • • •"
                className="w-full px-4 py-3 border rounded-lg text-center text-2xl tracking-widest focus:ring-2 focus:ring-blue-500"
                maxLength={4}
                required
                disabled={isOtpLoading}
              />
              <button
                type="submit"
                disabled={isOtpLoading || otp.length !== 4}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50"
              >
                {isOtpLoading ? "Verifying..." : "Verify OTP"}
              </button>
            </form>

            <div className="text-center space-y-2">
              {timer > 0 ? (
                <p className="text-sm text-gray-500">Resend in {timer}s</p>
              ) : (
                <button
                  onClick={handleResendOtp}
                  disabled={isPhoneLoading}
                  className="text-sm text-blue-600 font-medium disabled:opacity-50"
                >
                  {isPhoneLoading ? "Sending..." : "Resend OTP"}
                </button>
              )}
              <button
                onClick={() => setStep("phone")}
                className="block text-sm text-gray-600 mx-auto"
              >
                Change phone number
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
