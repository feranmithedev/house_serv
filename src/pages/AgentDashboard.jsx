import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import {
  House,
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { useInspections } from "../context/useInspections";

function AgentDashboard() {
  const { inspections } = useInspections();
  const [myProperties, setMyProperties] = useState([]);
  const [propertiesLoading, setPropertiesLoading] = useState(true);
  const [propertiesError, setPropertiesError] = useState("");
  const [application, setApplication] = useState(null);
  const [applicationLoading, setApplicationLoading] = useState(true);
  const [applicationError, setApplicationError] = useState("");

  useEffect(() => {
    async function fetchAgentApplication() {
      try {
        const response = await apiRequest("/api/agent/application");
        setApplication(response.data.application);
      } catch (error) {
        setApplicationError(error.message);
      } finally {
        setApplicationLoading(false);
      }
    }

    fetchAgentApplication();
  }, []);

  useEffect(() => {
    async function fetchAgentProperties() {
      try {
        const response = await apiRequest("/api/agent/properties");

        setMyProperties(
          response.data.properties.map((property) => ({
            ...property,
            listingStatus: property.listing_status,
          })),
        );
      } catch (error) {
        setPropertiesError(error.message);
      } finally {
        setPropertiesLoading(false);
      }
    }

    fetchAgentProperties();
  }, []);

  const currentUser = JSON.parse(localStorage.getItem("houseServUser") || "{}");

  const myPropertyIds = myProperties.map((property) => property.id);

  const myInspections = inspections.filter(
    (inspection) =>
      myPropertyIds.includes(inspection.propertyId) ||
      inspection.agentId?.toLowerCase() === currentUser.email?.toLowerCase(),
  );

  const totalInspections = myInspections.length;

  const pendingInspections = myInspections.filter(
    (inspection) => inspection.status === "Pending",
  ).length;

  const completedInspections = myInspections.filter(
    (inspection) => inspection.status === "Completed",
  ).length;

  const cancelledInspections = myInspections.filter(
    (inspection) => inspection.status === "Cancelled",
  ).length;

  const stats = [
    {
      title: "Properties Listed",
      value: myProperties.length,
      icon: House,
    },
    {
      title: "Inspection Requests",
      value: totalInspections,
      icon: CalendarDays,
    },
    {
      title: "Pending Requests",
      value: pendingInspections,
      icon: Clock,
    },
    {
      title: "Completed Inspections",
      value: completedInspections,
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F3EA] px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#174C3C]">
            Agent Dashboard
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#252925] md:text-4xl">
            Welcome, Agent!
          </h1>

          <p className="mt-3 text-gray-600">
            Manage your property listings and inspection requests.
          </p>
        </div>

        {/* Agent Verification */}
        <div className="mb-8">
          {applicationLoading ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <p className="text-sm text-gray-600">
                Checking your verification status...
              </p>
            </div>
          ) : applicationError ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <h2 className="font-bold text-red-900">
                Unable to load verification status
              </h2>
              <p className="mt-1 text-sm text-red-800">{applicationError}</p>
            </div>
          ) : !application ? (
            <div className="flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-1 shrink-0 text-amber-600"
                  size={25}
                />
                <div>
                  <h2 className="font-bold text-amber-900">
                    Complete your agent verification
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-amber-800">
                    Submit your agency details to begin the verification
                    process. Property publishing will be available after
                    approval.
                  </p>
                </div>
              </div>

              <Link
                to="/dashboard/agent/application"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#174C3C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#103A2D]"
              >
                Apply now
                <ArrowRight size={17} />
              </Link>
            </div>
          ) : application.status === "Pending" ? (
            <div className="flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Clock className="mt-1 shrink-0 text-amber-600" size={25} />
                <div>
                  <h2 className="font-bold text-amber-900">
                    Verification pending
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-amber-800">
                    Your agency application has been submitted and is awaiting
                    review.
                  </p>
                </div>
              </div>

              <Link
                to="/dashboard/agent/application"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-amber-700 px-5 py-3 text-sm font-semibold text-amber-900 transition hover:bg-amber-100"
              >
                View application
                <ArrowRight size={17} />
              </Link>
            </div>
          ) : application.status === "Approved" ? (
            <div className="flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-5">
              <CheckCircle className="mt-1 shrink-0 text-green-600" size={25} />
              <div>
                <h2 className="font-bold text-green-900">
                  Agent verification approved!
                </h2>
                <p className="mt-1 text-sm leading-6 text-green-800">
                  Your agency has been verified. You can now proceed with your
                  approved agent activities.
                </p>
              </div>
            </div>
          ) : application.status === "Rejected" ? (
            <div className="flex flex-col gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <XCircle className="mt-1 shrink-0 text-red-600" size={25} />
                <div>
                  <h2 className="font-bold text-red-900">
                    Application rejected
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-red-800">
                    Your application was not approved. You can review your
                    details and submit another application.
                  </p>
                </div>
              </div>

              <Link
                to="/dashboard/agent/application"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#174C3C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#103A2D]"
              >
                Update application
                <ArrowRight size={17} />
              </Link>
            </div>
          ) : null}
        </div>

        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#174C3C]/10">
                  <Icon size={23} className="text-[#174C3C]" />
                </div>

                <h2 className="mt-5 text-3xl font-bold text-[#252925]">
                  {stat.value}
                </h2>

                <p className="mt-1 text-sm text-gray-500">{stat.title}</p>
              </div>
            );
          })}
        </div>

        {/* Inspection Overview */}
        <div className="mt-8">
          <Link
            to="/dashboard/agent/inspections"
            className="inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#103A2D]"
          >
            <CalendarDays size={18} />
            Manage inspection requests
            <ArrowRight size={17} />
          </Link>
        </div>
        <section className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-[#252925]">
                Inspection Overview
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Keep track of your inspection activity.
              </p>
            </div>

            <Link
              to="/activity"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#174C3C] hover:underline"
            >
              View activity
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <Clock className="text-amber-500" size={25} />
              <h3 className="mt-4 text-2xl font-bold">{pendingInspections}</h3>
              <p className="mt-1 text-sm text-gray-500">Pending requests</p>
            </div>

            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <CheckCircle className="text-green-600" size={25} />
              <h3 className="mt-4 text-2xl font-bold">
                {completedInspections}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Completed inspections
              </p>
            </div>

            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <XCircle className="text-red-500" size={25} />
              <h3 className="mt-4 text-2xl font-bold">
                {cancelledInspections}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Cancelled inspections
              </p>
            </div>
          </div>
        </section>

        {/* Property Listings */}

        <section className="mt-4 rounded-2xl bg-white p-5 shadow-sm sm:p-6 md:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#252925]">
                Property Listings
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                View and manage all your property listings.
              </p>
            </div>

            <Link
              to="/dashboard/agent/properties"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#174C3C] px-5 py-3 font-semibold text-[#174C3C] transition hover:bg-[#174C3C]/5"
            >
              Manage Listings
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-[#F7F3EA] p-5">
              <p className="text-sm text-gray-500">Total listings</p>
              <h3 className="mt-2 text-2xl font-bold text-[#252925]">
                {myProperties.length}
              </h3>
            </div>

            <div className="rounded-xl bg-[#F7F3EA] p-5">
              <p className="text-sm text-gray-500">Approved listings</p>
              <h3 className="mt-2 text-2xl font-bold text-[#252925]">
                {
                  myProperties.filter(
                    (property) => property.listingStatus === "Approved",
                  ).length
                }
              </h3>
            </div>

            <div className="rounded-xl bg-[#F7F3EA] p-5">
              <p className="text-sm text-gray-500">Awaiting approval</p>
              <h3 className="mt-2 text-2xl font-bold text-[#252925]">
                {
                  myProperties.filter(
                    (property) => property.listingStatus === "Pending Review",
                  ).length
                }
              </h3>
            </div>
          </div>

          {propertiesLoading ? (
            <div className="mt-6 rounded-xl bg-[#F7F3EA] px-6 py-10 text-center">
              <p className="text-sm text-gray-600">
                Loading your property listings...
              </p>
            </div>
          ) : propertiesError ? (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-6 py-5">
              <h3 className="font-semibold text-red-900">
                Unable to load property listings
              </h3>
              <p className="mt-2 text-sm text-red-800">{propertiesError}</p>
            </div>
          ) : (
            myProperties.length === 0 && (
              <div className="mt-6 rounded-xl border border-dashed border-gray-300 px-6 py-10 text-center">
                <House size={36} className="mx-auto text-[#174C3C]/50" />

                <h3 className="mt-4 text-lg font-bold text-[#252925]">
                  No property listings yet
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Start by adding your first property. Your submitted listings
                  will appear here.
                </p>

                <Link
                  to="/dashboard/agent/properties/new"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#174C3C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#103A2D]"
                >
                  <House size={17} />
                  Add your first property
                </Link>
              </div>
            )
          )}
        </section>
      </div>
    </div>
  );
}

export default AgentDashboard;
