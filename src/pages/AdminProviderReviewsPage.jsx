import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  ExternalLink,
} from "lucide-react";

import { apiRequest } from "../services/api";

function AdminProviderReviewsPage() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isReviewing, setIsReviewing] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchApplications() {
      try {
        const response = await apiRequest("/api/admin/provider-applications");

        setApplications(response.data.applications);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchApplications();
  }, []);

  const pendingApplications = applications.filter(
    (application) => application.status === "Pending",
  );

  const reviewedApplications = applications.filter(
    (application) => application.status !== "Pending",
  );

  async function handleReview(applicationId, status) {
    const action = status === "Approved" ? "approve" : "reject";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this provider application?`,
    );

    if (!confirmed) return;

    setIsReviewing(applicationId);
    setMessage("");
    setError("");

    try {
      const response = await apiRequest(
        `/api/admin/provider-applications/${applicationId}/review`,
        {
          method: "PATCH",
          body: JSON.stringify({ status }),
        },
      );

      setApplications((previousApplications) =>
        previousApplications.map((application) =>
          application.id === applicationId
            ? { ...application, status }
            : application,
        ),
      );

      setMessage(response.message);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsReviewing(null);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F3EA] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/dashboard/admin"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#174C3C] hover:underline"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#174C3C]">
            Administration
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#252925]">
            Service Provider Applications
          </h1>

          <p className="mt-3 text-gray-600">
            Review professional profiles and manage service provider approvals.
          </p>
        </div>

        {message && (
          <div className="mb-6 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-800">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-800">
            {error}
          </div>
        )}

        <div className="mb-10 grid gap-4 sm:grid-cols-2">
          <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm text-gray-500">Pending Applications</p>

            <p className="mt-2 text-3xl font-bold text-[#252925]">
              {pendingApplications.length}
            </p>
          </div>

          <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm text-gray-500">Reviewed Applications</p>

            <p className="mt-2 text-3xl font-bold text-[#252925]">
              {reviewedApplications.length}
            </p>
          </div>
        </div>

        <section>
          <h2 className="mb-5 text-xl font-bold text-[#252925]">
            Pending Review
          </h2>

          {isLoading ? (
            <div className="min-w-0 rounded-2xl bg-white p-6 text-center shadow-sm">
              <p className="text-sm text-gray-500">
                Loading provider applications...
              </p>
            </div>
          ) : pendingApplications.length === 0 ? (
            <div className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6">
              <Clock size={32} className="mx-auto text-gray-400" />

              <h3 className="mt-4 font-bold text-[#252925]">
                No pending applications
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                New service provider applications will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {pendingApplications.map((application) => (
                <div className="rounded-2xl bg-white p-6 text-center shadow-sm sm:p-10">
                  <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
                    <div>
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                        Pending
                      </span>

                      <h3 className="mt-4 text-xl font-bold text-[#252925]">
                        {application.fullName}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {application.businessName ||
                          "Independent Service Provider"}
                      </p>
                    </div>

                    <p className="text-xs text-gray-400">
                      Submitted{" "}
                      {new Date(application.submittedAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="mt-6 grid gap-5 border-t border-gray-100 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-gray-400">Email address</p>
                      <p className="mt-1 wrap-break-word text-sm text-[#252925]">
                        {application.email}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Phone number</p>
                      <p className="mt-1 wrap-break-word text-sm text-[#252925]">
                        {application.phone}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Business address</p>
                      <p className="mt-1 wrap-break-word text-sm text-[#252925]">
                        {application.businessAddress}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">
                        Years of experience
                      </p>
                      <p className="mt-1 text-sm text-[#252925]">
                        {application.experience} years
                      </p>
                    </div>

                    <div className="sm:col-span-2">
                      <p className="text-xs text-gray-400">Services offered</p>

                      <div className="mt-2 flex flex-wrap gap-2">
                        {(application.serviceCategories || []).map(
                          (category) => (
                            <span
                              key={category}
                              className="rounded-full bg-[#174C3C]/10 px-3 py-1 text-xs font-medium text-[#174C3C]"
                            >
                              {category}
                            </span>
                          ),
                        )}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <p className="text-xs text-gray-400">
                        Qualifications or certifications
                      </p>

                      <p className="mt-1 wrap-break-word text-sm leading-6 text-[#252925]">
                        {application.qualification || "Not provided"}
                      </p>
                    </div>

                    <div className="sm:col-span-2">
                      <p className="text-xs text-gray-400">
                        Description of services
                      </p>

                      <p className="mt-1 wrap-break-word text-sm leading-6 text-[#252925]">
                        {application.description}
                      </p>
                    </div>

                    {application.portfolioLink && (
                      <div className="sm:col-span-2">
                        <p className="text-xs text-gray-400">
                          Portfolio / Previous Work
                        </p>

                        <a
                          href={application.portfolioLink}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#174C3C] hover:underline"
                        >
                          View Portfolio
                          <ExternalLink size={15} />
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5 min-[420px]:flex-row min-[420px]:flex-wrap">
                    <button
                      onClick={() => handleReview(application.id, "Approved")}
                      disabled={isReviewing === application.id}
                      className="inline-flex items-center w-full justify-center min-[420px]:w-auto gap-2 rounded-xl bg-[#174C3C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#10392D] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <CheckCircle size={17} />
                      {isReviewing === application.id
                        ? "Processing..."
                        : "Approve Application"}
                    </button>

                    <button
                      onClick={() => handleReview(application.id, "Rejected")}
                      disabled={isReviewing === application.id}
                      className="inline-flex items-center w-full justify-center min-[420px]:w-auto gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <XCircle size={17} />
                      {isReviewing === application.id
                        ? "Processing..."
                        : "Reject Application"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {reviewedApplications.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-5 text-xl font-bold text-[#252925]">
              Previously Reviewed
            </h2>

            <div className="space-y-3">
              {reviewedApplications.map((application) => (
                <div
                  key={application.id}
                  className="flex min-w-0 flex-col gap-3 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5"
                >
                  <div>
                    <h3 className="font-semibold text-[#252925]">
                      {application.fullName}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {application.businessName ||
                        "Independent Service Provider"}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                      application.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {application.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default AdminProviderReviewsPage;
