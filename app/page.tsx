
"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent } from "react";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive and professional websites built to grow your business.",
  },
  {
    number: "02",
    title: "Business Websites",
    description:
      "Build your digital identity with websites for shops, restaurants and companies.",
  },
  {
    number: "03",
    title: "Landing Pages",
    description:
      "Beautiful landing pages designed to attract visitors and generate enquiries.",
  },
];

const projects = [
  {
    number: "01",
    title: "E-Commerce Website",
    description: "A modern online shopping experience.",
    category: "E-Commerce",
    type: "shop",
  },
  {
    number: "02",
    title: "Restaurant Website",
    description: "An elegant digital experience for restaurants.",
    category: "Business Website",
    type: "restaurant",
  },
  {
    number: "03",
    title: "Startup Website",
    description: "A modern landing page for growing startups.",
    category: "Landing Page",
    type: "startup",
  },
];

const whatsappLink =
  "https://wa.me/917989089701?text=Hi%20WEBNEX!%20I%20want%20to%20build%20a%20website.";

function WebnexLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/webnex-logo.png"
      alt="WEBNEX Logo"
      width={220}
      height={70}
      priority
      className={`h-auto w-auto object-contain ${className}`}
    />
  );
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    websiteType: "",
    budget: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `
NEW WEBNEX ENQUIRY

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Website Type: ${form.websiteType}
Budget: ${form.budget}

Project Details:
${form.message}
    `;

    window.open(
      `https://wa.me/917989089701?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-white">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-[#080b12]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a href="#home" onClick={closeMobileMenu} aria-label="WEBNEX Home">
            <WebnexLogo className="max-h-12 max-w-[170px]" />
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-7 text-sm text-gray-300 md:flex">
            <a href="#home" className="hover:text-blue-400">Home</a>
            <a href="#services" className="hover:text-blue-400">Services</a>
            <a href="#portfolio" className="hover:text-blue-400">Portfolio</a>
            <a href="#about" className="hover:text-blue-400">About</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
          </div>

          <div className="flex items-center gap-3">

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold hover:bg-blue-500 sm:inline-block"
            >
              Let's Talk →
            </a>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="rounded-lg border border-gray-700 px-4 py-2 text-xl text-white md:hidden"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>

          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#080b12] px-6 py-5 md:hidden">
            <div className="flex flex-col gap-5 text-gray-300">

              {[
                ["Home", "#home"],
                ["Services", "#services"],
                ["Portfolio", "#portfolio"],
                ["About", "#about"],
                ["Contact", "#contact"],
              ].map(([label, link]) => (
                <a
                  key={label}
                  href={link}
                  onClick={closeMobileMenu}
                  className="font-medium hover:text-blue-400"
                >
                  {label}
                </a>
              ))}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-blue-600 px-5 py-3 text-center font-semibold text-white"
              >
                Let's Talk →
              </a>

            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32"
      >
        <div>

          <p className="mb-6 inline-block rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            ✦ DIGITAL SOLUTIONS FOR MODERN BUSINESS
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            We Build
            <span className="block text-blue-500">Digital</span>
            Experiences.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-400">
            Your Business. Our Digital Solutions. We create modern,
            responsive and professional websites that help businesses
            grow online.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-blue-600 px-7 py-4 font-semibold hover:bg-blue-500"
            >
              Start Your Project →
            </a>

            <a
              href="#portfolio"
              className="rounded-full border border-gray-700 px-7 py-4 font-semibold hover:border-blue-500"
            >
              Explore Our Work
            </a>
          </div>

          <div className="mt-12 flex gap-10">
            <div>
              <p className="text-3xl font-bold text-blue-400">100%</p>
              <p className="mt-1 text-sm text-gray-500">Responsive Design</p>
            </div>

            <div>
              <p className="text-3xl font-bold text-blue-400">24/7</p>
              <p className="mt-1 text-sm text-gray-500">Online Presence</p>
            </div>
          </div>
        </div>

        {/* HERO PREVIEW */}
        <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-purple-600/10 p-6 md:p-8">
          <div className="rounded-2xl border border-white/10 bg-[#101725] p-8">

            <div className="mb-8 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="h-3 w-3 rounded-full bg-green-500" />
            </div>

            <div className="mb-6">
              <WebnexLogo className="max-h-16 max-w-[220px]" />
            </div>

            <p className="text-sm tracking-widest text-blue-400">
              WELCOME TO WEBNEX
            </p>

            <h2 className="mt-5 text-4xl font-bold">Your Vision.</h2>
            <h2 className="text-4xl font-bold text-blue-500">
              Our Creation.
            </h2>

            <div className="mt-8 space-y-4">
              <div className="h-3 w-full rounded-full bg-gray-700" />
              <div className="h-3 w-4/5 rounded-full bg-gray-700" />
              <div className="h-3 w-3/5 rounded-full bg-gray-700" />
            </div>

            <div className="mt-8 rounded-xl bg-blue-600 p-4 text-center font-semibold">
              Let's Build Something Great
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#0d121d] px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-semibold tracking-widest text-blue-400">
            WHAT WE DO
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Our Services
          </h2>

          <p className="mt-4 max-w-xl text-gray-400">
            Everything your business needs to build a strong online presence.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="rounded-2xl border border-gray-800 bg-[#111827] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500"
              >
                <p className="text-3xl font-bold text-blue-500">
                  {service.number}
                </p>

                <h3 className="mt-6 text-xl font-bold">{service.title}</h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="mt-7 inline-block text-sm font-semibold text-blue-400"
                >
                  Get Started →
                </a>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-semibold tracking-widest text-blue-400">
            OUR WORK
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-4 max-w-xl text-gray-400">
            Explore our professional website design concepts.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((project) => (
              <div
                key={project.number}
                className="overflow-hidden rounded-2xl border border-gray-800 bg-[#111827] transition duration-300 hover:-translate-y-2 hover:border-blue-500"
              >

                <div className="bg-[#080b12] p-3">
                  <div className="flex items-center gap-2 rounded-t-lg bg-[#202938] px-3 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

                    <div className="ml-3 flex-1 rounded-md bg-[#111827] px-3 py-1 text-xs text-gray-400">
                      www.{project.type}.demo
                    </div>
                  </div>

                  {/* E-COMMERCE */}
                  {project.type === "shop" && (
                    <div className="min-h-64 bg-[#f5f5f5] p-5 text-gray-900">

                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-black tracking-wide">
                          LUXE.
                        </h3>
                        <span className="text-xs">HOME　 SHOP　 CART</span>
                      </div>

                      <div className="mt-7 rounded-xl bg-gradient-to-r from-gray-300 to-gray-100 p-5">
                        <p className="text-xs tracking-widest">
                          NEW COLLECTION
                        </p>

                        <h3 className="mt-2 text-2xl font-black">
                          STYLE YOUR LIFE.
                        </h3>

                        <p className="mt-2 text-xs">
                          Discover something beautiful.
                        </p>

                        <div className="mt-4 inline-block rounded-full bg-black px-4 py-2 text-xs text-white">
                          SHOP NOW
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-2">
                        <div className="rounded-lg bg-white p-3 text-center">
                          <span className="text-3xl">👟</span>
                          <p className="mt-2 text-xs font-bold">Shoes</p>
                        </div>

                        <div className="rounded-lg bg-white p-3 text-center">
                          <span className="text-3xl">⌚</span>
                          <p className="mt-2 text-xs font-bold">Watches</p>
                        </div>

                        <div className="rounded-lg bg-white p-3 text-center">
                          <span className="text-3xl">👜</span>
                          <p className="mt-2 text-xs font-bold">Fashion</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* RESTAURANT */}
                  {project.type === "restaurant" && (
                    <div className="min-h-64 bg-[#24150f] p-5 text-white">

                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-black tracking-widest text-amber-400">
                          THE TASTE
                        </h3>
                        <span className="text-xs text-gray-300">
                          HOME　 MENU
                        </span>
                      </div>

                      <div className="mt-6 rounded-xl border border-amber-500/20 bg-gradient-to-br from-orange-950 to-stone-900 p-5 text-center">
                        <span className="text-5xl">🍽️</span>

                        <h3 className="mt-3 text-2xl font-black">
                          A TASTE OF
                        </h3>

                        <h3 className="text-2xl font-black text-amber-400">
                          PERFECTION
                        </h3>

                        <p className="mt-2 text-xs text-gray-300">
                          Fresh food. Beautiful moments.
                        </p>

                        <div className="mt-4 inline-block rounded-full bg-amber-500 px-5 py-2 text-xs font-bold text-black">
                          EXPLORE MENU
                        </div>
                      </div>

                      <div className="mt-4 flex justify-around text-center text-xs">
                        <span>🍕 Pizza</span>
                        <span>🍔 Burgers</span>
                        <span>🍝 Pasta</span>
                      </div>
                    </div>
                  )}

                  {/* STARTUP */}
                  {project.type === "startup" && (
                    <div className="min-h-64 bg-[#101a32] p-5 text-white">

                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-black">
                          NOVA<span className="text-cyan-400">TECH</span>
                        </h3>

                        <span className="text-xs text-gray-300">
                          ABOUT　 SERVICES
                        </span>
                      </div>

                      <div className="mt-7 rounded-xl bg-gradient-to-br from-blue-700 to-purple-800 p-5">
                        <p className="text-xs tracking-widest text-cyan-200">
                          INNOVATE YOUR FUTURE
                        </p>

                        <h3 className="mt-3 text-3xl font-black">
                          THINK BIG.
                        </h3>

                        <h3 className="text-3xl font-black text-cyan-300">
                          BUILD BETTER.
                        </h3>

                        <p className="mt-3 text-xs text-blue-100">
                          Technology that moves your business forward.
                        </p>

                        <div className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-xs font-bold text-blue-900">
                          GET STARTED
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="rounded-lg bg-white/10 p-2">
                          Innovation
                        </div>
                        <div className="rounded-lg bg-white/10 p-2">
                          Growth
                        </div>
                        <div className="rounded-lg bg-white/10 p-2">
                          Technology
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* PROJECT DETAILS */}
                <div className="p-6">

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-blue-400">
                      {project.category}
                    </span>

                    <span className="text-xs text-gray-500">
                      PROJECT {project.number}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <a
                    href="#contact"
                    className="mt-5 inline-block text-sm font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Build Something Similar →
                  </a>

                </div>
              </div>
            ))}

          </div>

          <p className="mt-8 text-center text-sm text-gray-500">
            These are original demonstration concepts created by WEBNEX.
            They are not completed client projects.
          </p>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#0d121d] px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="text-sm font-semibold tracking-widest text-blue-400">
              ABOUT WEBNEX
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Turning Ideas Into Powerful Digital Experiences.
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-400">
              WEBNEX is a web development brand focused on helping businesses
              establish their digital identity through clean design,
              modern technology and user-friendly experiences.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-block rounded-full bg-blue-600 px-7 py-4 font-semibold hover:bg-blue-500"
            >
              Work With Us →
            </a>
          </div>

          <div className="flex flex-col items-center justify-center rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-purple-600/10 p-10 text-center">
            <WebnexLogo className="max-h-28 max-w-full" />

            <p className="mt-5 text-lg text-gray-300">Your Business.</p>

            <p className="text-lg font-semibold text-blue-400">
              Our Digital Solutions.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-5xl">

          <div className="mb-12 text-center">
            <p className="text-sm font-semibold tracking-widest text-blue-400">
              LET'S WORK TOGETHER
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Start Your Project
            </h2>

            <p className="mt-5 text-gray-400">
              Tell us about your idea. Let's build something amazing.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-gray-800 bg-[#111827] p-7 md:p-12"
          >

            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Full Name *
                </label>

                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-gray-700 bg-[#080b12] p-4 text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Email Address *
                </label>

                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-700 bg-[#080b12] p-4 text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border border-gray-700 bg-[#080b12] p-4 text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Website Type *
                </label>

                <select
                  required
                  value={form.websiteType}
                  onChange={(e) =>
                    setForm({ ...form, websiteType: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-700 bg-[#080b12] p-4 text-white outline-none focus:border-blue-500"
                >
                  <option value="">Select website type</option>
                  <option>Business Website</option>
                  <option>E-Commerce Website</option>
                  <option>Portfolio Website</option>
                  <option>Landing Page</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm text-gray-300">
                  Project Budget
                </label>

                <select
                  value={form.budget}
                  onChange={(e) =>
                    setForm({ ...form, budget: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-700 bg-[#080b12] p-4 text-white outline-none focus:border-blue-500"
                >
                  <option value="">Select your budget</option>
                  <option>Below ₹5,000</option>
                  <option>₹5,000 - ₹10,000</option>
                  <option>₹10,000 - ₹25,000</option>
                  <option>₹25,000+</option>
                  <option>Not decided</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm text-gray-300">
                  Tell us about your project *
                </label>

                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Describe your website requirements..."
                  className="w-full rounded-xl border border-gray-700 bg-[#080b12] p-4 text-white outline-none focus:border-blue-500"
                />
              </div>

            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-blue-600 px-8 py-4 font-bold transition hover:bg-blue-500"
            >
              Submit Enquiry via WhatsApp →
            </button>

            <p className="mt-4 text-center text-sm text-gray-500">
              Your enquiry will open directly in WhatsApp.
            </p>

          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">

          <a href="#home" aria-label="WEBNEX Home">
            <WebnexLogo className="max-h-12 max-w-[160px]" />
          </a>

          <p className="text-center text-sm text-gray-500">
            © 2026 WEBNEX. All rights reserved.
          </p>

          <a
            href="#home"
            className="text-sm text-gray-400 hover:text-blue-400"
          >
            Back to top ↑
          </a>

        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with WEBNEX on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-green-500 px-6 py-4 font-bold text-white shadow-lg transition hover:scale-105 hover:bg-green-600"
      >
        💬 WhatsApp
      </a>

    </main>
  );
}
