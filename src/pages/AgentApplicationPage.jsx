import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Send,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

import { apiRequest } from "../services/api";

function AgentApplicationPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [agencyName, setAgencyName] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");

  useEffect(() => {
    async function fetchApplication() {
      try {
        const response = await apiRequest("/api/agent/application");

        const application = response.data.application;

        if (application) {
          setAgencyName(application.agencyName || "");
          setBusinessAddress(application.businessAddress || "");
          setApplicationStatus(application.status);
        }
      } catch (error) {
        setMessage(error.message);
        setMessageType("error");
      } finally {
        setIsLoading(false);
      }
    }

    fetchApplication();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (!agencyName.trim() || !businessAddress.trim()) {
      setMessage("Please complete all required fields.");
      setMessageType("error");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await apiRequest("/api/agent/application", {
        method: "POST",
        body: JSON.stringify({
          agencyName: agencyName.trim(),
          businessAddress: businessAddress.trim(),
        }),
      });

      setApplicationStatus(response.data.status);
      setMessage(response.message);
      setMessageType("success");
    } catch (error) {
      setMessage(error.message);
      setMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F3EA]">
        <p className="text-gray-600">Loading your application...</p>
      </div>
    );
  }

  const statusStyles = {
    Pending: {
      icon: Clock,
      color: "text-amber-700",
      background: "bg-amber-50 border-amber-200",
      description: "Your application is awaiting review.",
    },
    Approved: {
      icon: CheckCircle,
      color: "text-green-700",
      background: "bg-green-50 border-green-200",
      description: "Your agent application has been approved.",
    },
    Rejected: {
      icon: XCircle,
      color: "text-red-700",
      background: "bg-red-50 border-red-200",
      description:
        "Your application was rejected. You can update and resubmit it.",
    },
  };

  const currentStatus = applicationStatus
    ? statusStyles[applicationStatus]
    : null;

  const StatusIcon = currentStatus?.icon;

  return (
    <div className="min-h-screen bg-[#F7F3EA] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-2xl">
        <Link
          to="/dashboard/agent"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#174C3C] hover:underline"
        >
          <ArrowLeft size={18} />
          Back to dashboard
        </Link>

        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#174C3C]/10">
            <Building2 size={28} className="text-[#174C3C]" />
          </div>

          <h1 className="text-2xl font-bold text-[#252925] sm:text-3xl">
            Agent Verification Application
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Submit your agency details for verification. Our team will review
            your application before you can publish property listings.
          </p>

          {currentStatus && (
            <div
              className={`mt-7 flex items-start gap-3 rounded-xl border p-4 ${currentStatus.background}`}
            >
              <StatusIcon size={22} className={currentStatus.color} />

              <div>
                <p className={`font-semibold ${currentStatus.color}`}>
                  Application {applicationStatus}
                </p>
                <p className={`mt-1 text-sm ${currentStatus.color}`}>
                  {currentStatus.description}
                </p>
              </div>
            </div>
          )}

          {message && (
            <div
              className={`mt-6 rounded-xl border p-4 text-sm ${
                messageType === "success"
                  ? "border-green-200 bg-green-50 text-green-800"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label
                htmlFor="agencyName"
                className="mb-2 block text-sm font-semibold text-[#252925]"
              >
                Agency Name
              </label>

              <div className="relative">
                <Building2
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="agencyName"
                  type="text"
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value)}
                  placeholder="Enter your agency name"
                  required
                  maxLength={150}
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none transition focus:border-[#174C3C] focus:ring-2 focus:ring-[#174C3C]/10 disabled:bg-gray-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="businessAddress"
                className="mb-2 block text-sm font-semibold text-[#252925]"
              >
                Business Address
              </label>

              <div className="relative">
                <MapPin
                  size={19}
                  className="absolute left-4 top-4 text-gray-400"
                />

                <textarea
                  id="businessAddress"
                  value={businessAddress}
                  onChange={(e) => setBusinessAddress(e.target.value)}
                  placeholder="Enter your agency's business address"
                  required
                  maxLength={255}
                  rows={3}
                  disabled={isSubmitting}
                  className="w-full resize-none rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none transition focus:border-[#174C3C] focus:ring-2 focus:ring-[#174C3C]/10 disabled:bg-gray-100"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174C3C] px-5 py-3.5 font-semibold text-white transition hover:bg-[#103A2D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={18} />
              {isSubmitting
                ? "Submitting..."
                : applicationStatus
                  ? "Update / Resubmit Application"
                  : "Submit Application"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AgentApplicationPage;
