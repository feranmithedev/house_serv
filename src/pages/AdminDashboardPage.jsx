import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Users,
  House,
  BriefcaseBusiness,
  Wrench,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { apiRequest } from "../services/api";

function AdminDashboardPage() {
  const [userStats, setUserStats] = useState({
    total: 0,
    houseFinders: 0,
    realEstateAgents: 0,
    serviceProviders: 0,
  });
  const [propertyStats, setPropertyStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    drafts: 0,
  });
  const [applicationStats, setApplicationStats] = useState({
    agents: {
      total: 0,
      pending: 0,
      approved: 0,
      rejected: 0,
    },
    providers: {
      total: 0,
      pending: 0,
      approved: 0,
      rejected: 0,
    },
  });

  useEffect(() => {
    async function fetchUserStatistics() {
      try {
        const result = await apiRequest("/api/admin/users/statistics");
        setUserStats(result.data);
      } catch (error) {
        console.error("Failed to fetch user statistics:", error);
      }
    }

    fetchUserStatistics();
  }, []);

  useEffect(() => {
    async function fetchPropertyStatistics() {
      try {
        const result = await apiRequest("/api/admin/properties/statistics");
        setPropertyStats(result.data);
      } catch (error) {
        console.error("Failed to fetch property statistics:", error);
      }
    }

    fetchPropertyStatistics();
  }, []);

  useEffect(() => {
    async function fetchApplicationStatistics() {
      try {
        const result = await apiRequest("/api/admin/applications/statistics");

        setApplicationStats(result.data);
      } catch (error) {
        console.error("Failed to fetch application statistics:", error);
      }
    }

    fetchApplicationStatistics();
  }, []);

  const stats = [
    {
      title: "Registered Users",
      value: userStats.total,
      description: "Total accounts created",
      icon: Users,
    },
    {
      title: "Property Listings",
      value: propertyStats.total,
      description: `${propertyStats.pending} awaiting approval`,
      icon: House,
    },
    {
      title: "Pending Agent Applications",
      value: applicationStats.agents.pending,
      description: "Agents awaiting verification",
      icon: BriefcaseBusiness,
    },
    {
      title: "Pending Provider Applications",
      value: applicationStats.providers.pending,
      description: "Providers awaiting verification",
      icon: Wrench,
    },
  ];

  const reviewSections = [
    {
      title: "Property Reviews",
      description:
        "Review submitted property listings and approve or reject them.",
      pending: propertyStats.pending,
      link: "/dashboard/admin/properties",
      icon: House,
    },
    {
      title: "Agent Verification",
      description:
        "Review real estate agent applications and verify their professional details.",
      pending: applicationStats.agents.pending,
      link: "/dashboard/admin/agents",
      icon: BriefcaseBusiness,
    },
    {
      title: "Provider Verification",
      description:
        "Review service provider applications and approve qualified professionals.",
      pending: applicationStats.providers.pending,
      link: "/admin/provider-reviews",
      icon: Wrench,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F3EA] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#174C3C]">
            House&Serv Administration
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#252925] md:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-3 text-gray-600">
            Monitor platform activity and manage verification requests.
          </p>
        </div>

        {/* Overview Statistics */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#174C3C]/10 text-[#174C3C]">
                  <Icon size={24} />
                </div>

                <h2 className="mt-5 text-3xl font-bold text-[#252925]">
                  {stat.value}
                </h2>

                <p className="mt-2 text-sm font-semibold text-[#252925]">
                  {stat.title}
                </p>

                <p className="mt-2 text-xs text-gray-500">{stat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Property Listing Breakdown */}
        <div className="mt-8">
          <h2 className="mb-5 text-xl font-bold text-[#252925]">
            Property Listing Breakdown
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm font-medium text-gray-500">
                Approved Properties
              </p>

              <h3 className="mt-3 text-3xl font-bold text-green-700">
                {propertyStats.approved}
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Properties approved for listing
              </p>
            </div>

            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm font-medium text-gray-500">
                Rejected Properties
              </p>

              <h3 className="mt-3 text-3xl font-bold text-red-600">
                {propertyStats.rejected}
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Properties that were rejected
              </p>
            </div>

            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm font-medium text-gray-500">
                Draft Properties
              </p>

              <h3 className="mt-3 text-3xl font-bold text-gray-700">
                {propertyStats.drafts}
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Listings saved but not submitted
              </p>
            </div>
          </div>
        </div>

        {/* User Account Breakdown */}
        <div className="mt-10">
          <h2 className="mb-5 text-xl font-bold text-[#252925]">
            User Account Breakdown
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm font-medium text-gray-500">House Finders</p>

              <h3 className="mt-3 text-3xl font-bold text-[#174C3C]">
                {userStats.houseFinders}
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Users looking for properties
              </p>
            </div>

            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm font-medium text-gray-500">
                Real Estate Agents
              </p>

              <h3 className="mt-3 text-3xl font-bold text-[#174C3C]">
                {userStats.realEstateAgents}
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Accounts registered as agents
              </p>
            </div>

            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm font-medium text-gray-500">
                Service Providers
              </p>

              <h3 className="mt-3 text-3xl font-bold text-[#174C3C]">
                {userStats.serviceProviders}
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Accounts registered as providers
              </p>
            </div>
          </div>
        </div>

        {/* Review Management */}
        <div className="mt-14">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#252925]">
              Review Management
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Manage property listings, agent applications and service provider
              applications.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {reviewSections.map((section) => {
              const Icon = section.icon;

              return (
                <div
                  key={section.title}
                  className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#174C3C]/10 text-[#174C3C]">
                      <Icon size={24} />
                    </div>

                    <span className="rounded-full bg-[#F7F3EA] px-3 py-1 text-xs font-semibold text-[#174C3C]">
                      {section.pending} pending
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#252925]">
                    {section.title}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-gray-500">
                    {section.description}
                  </p>

                  <Link
                    to={section.link}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#174C3C] transition hover:gap-3"
                  >
                    Manage reviews
                    <ArrowRight size={17} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Admin Notice */}
        <div className="mt-12 flex items-start gap-3 rounded-2xl bg-[#E5EBE4] p-4 sm:gap-4 sm:p-6">
          <ShieldCheck size={25} className="mt-1 shrink-0 text-[#174C3C]" />

          <div className="min-w-0">
            <h3 className="font-bold text-[#252925]">
              Platform administration
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Use the review sections to manage submitted listings and
              professional applications. Approval decisions will update their
              respective platform records.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardPage;
