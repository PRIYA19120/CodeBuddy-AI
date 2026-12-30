"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";

const courses = [
  {
    title: "C Programming",
    category: "Programming",
    level: "Beginner",
    progress: 65,
    icon: "C",
    gradient: "from-blue-700 to-cyan-500",
    description: "Build strong programming fundamentals."
  },
  {
    title: "C++ Fundamentals",
    category: "Computer Science",
    level: "Beginner",
    progress: 40,
    icon: "C++",
    gradient: "from-indigo-700 to-blue-500",
    description: "Learn OOP and problem solving."
  },
  {
    title: "Python Programming",
    category: "Programming",
    level: "Beginner",
    progress: 75,
    icon: "Py",
    gradient: "from-teal-700 to-cyan-500",
    description: "Explore Python from basics to projects."
  },
  {
    title: "JavaScript Essentials",
    category: "Web Development",
    level: "Beginner",
    progress: 30,
    icon: "JS",
    gradient: "from-blue-600 to-sky-400",
    description: "Create interactive web experiences."
  },
  {
    title: "Data Structures",
    category: "Computer Science",
    level: "Intermediate",
    progress: 25,
    icon: "DSA",
    gradient: "from-blue-800 to-indigo-500",
    description: "Understand arrays, stacks and queues."
  },
  {
    title: "AI Coding Assistant",
    category: "Artificial Intelligence",
    level: "All Levels",
    progress: 0,
    icon: "AI",
    gradient: "from-cyan-700 to-blue-600",
    description: "Get coding explanations and hints."
  }
];

const categories = [
  "All",
  "Programming",
  "Web Development",
  "Computer Science",
  "Artificial Intelligence"
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#152342] to-[#1E3A5F] text-white">

      <Navbar />

      <div className="mx-auto grid max-w-[1500px] gap-6 p-4 lg:grid-cols-[260px_1fr] lg:p-7">

        <Sidebar />

        <main className="min-w-0">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="text-sm text-sky-300">
                Welcome back, Student 👋
              </p>

              <h2 className="mt-1 text-2xl font-bold text-white">
                My Learning Space
              </h2>
            </div>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="w-full rounded-xl border border-blue-400/30 bg-[#243B60] px-4 py-3 text-sm text-white outline-none placeholder:text-blue-200 focus:border-sky-400 sm:w-64"
            />
          </div>

          <Hero />

          <section id="courses" className="mt-8">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

              <div>
                <h2 className="text-2xl font-bold text-white">
                  My Courses
                </h2>

                <p className="mt-1 text-sm text-blue-200">
                  Continue your coding journey
                </p>
              </div>

              <a
                href="/courses"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-3 text-sm font-semibold text-white"
              >
                + Explore New Courses
              </a>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">

              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-4 py-2 text-xs ${
                    category === item
                      ? "bg-blue-600 text-white"
                      : "border border-blue-400/25 bg-[#263F66] text-blue-100 hover:bg-blue-600"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>

            {filteredCourses.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {filteredCourses.map((course) => (
                  <Card
                    key={course.title}
                    {...course}
                  />
                ))}

              </div>
            ) : (
              <div className="rounded-2xl border border-blue-400/20 bg-[#1E3050] p-10 text-center">

                <h3 className="text-xl font-bold">
                  No Courses Found
                </h3>

                <p className="mt-2 text-sm text-blue-200">
                  Try searching for another course.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                  className="mt-5 rounded-xl bg-blue-600 px-5 py-2 text-sm"
                >
                  Reset Search
                </button>

              </div>
            )}

          </section>

        </main>
      </div>

      <Footer />

    </div>
  );
}