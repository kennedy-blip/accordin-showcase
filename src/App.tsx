import { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/Accordion";

const faqs = [
  {
    id: "faq-1",
    question: "What is an accordion component?",
    answer:
      "An accordion is a UI component that allows users to expand and collapse sections of content. It helps organize information in a compact way, reducing clutter and improving user experience.",
  },
  {
    id: "faq-2",
    question: "When should I use an accordion?",
    answer:
      "Accordions are ideal for FAQs, product details, settings panels, and any content that can be logically grouped. They work best when users need to see only specific sections at a time.",
  },
  {
    id: "faq-3",
    question: "What's the difference between single and multiple modes?",
    answer:
      "In single mode (exclusive), only one section can be open at a time. In multiple mode, users can open multiple sections simultaneously. Choose based on your content structure and user needs.",
  },
  {
    id: "faq-4",
    question: "How do nested accordions work?",
    answer:
      "Nested accordions allow hierarchical content organization. Each nested accordion maintains its own state independently, creating a tree-like structure for complex information.",
  },
];

const features = [
  {
    id: "feat-1",
    title: "Smooth Animations",
    description:
      "All accordion transitions use carefully timed CSS animations with easing functions for buttery-smooth expand and collapse effects.",
  },
  {
    id: "feat-2",
    title: "Icon Rotation",
    description:
      "Icons rotate 180 degrees (or 45 for plus icons) when items expand, providing clear visual feedback about the accordion state.",
  },
  {
    id: "feat-3",
    title: "Accessibility",
    description:
      "Built with proper ARIA attributes, keyboard navigation support, and focus management for inclusive user experiences.",
  },
  {
    id: "feat-4",
    title: "Flexible Modes",
    description:
      "Switch between exclusive (single) and inclusive (multiple) modes depending on your content needs.",
  },
];

const pricingTiers = [
  {
    id: "starter",
    name: "Starter",
    price: "$0",
    features: [
      "1 Project",
      "Basic Components",
      "Community Support",
      "1GB Storage",
    ],
  },
  {
    id: "pro",
    name: "Professional",
    price: "$29",
    features: [
      "Unlimited Projects",
      "All Components",
      "Priority Support",
      "100GB Storage",
      "Custom Themes",
      "Analytics Dashboard",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$99",
    features: [
      "Everything in Pro",
      "Dedicated Manager",
      "Custom Integrations",
      "Unlimited Storage",
      "SLA Guarantee",
      "Advanced Security",
      "White Labeling",
    ],
  },
];

export function App() {
  const [mode, setMode] = useState<"single" | "multiple">("single");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-200">
              <svg
                className="h-5 w-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Accordion Showcase
              </h1>
              <p className="text-sm text-slate-500">
                Smooth animations • Multiple modes • Nested support
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        {/* Mode Toggle */}
        <section className="mb-12">
          <div className="flex items-center justify-center gap-2 rounded-2xl bg-slate-100 p-1">
            <button
              onClick={() => setMode("single")}
              className={`rounded-xl px-6 py-2.5 text-sm font-medium transition-all duration-200 ${
                mode === "single"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Exclusive Mode
            </button>
            <button
              onClick={() => setMode("multiple")}
              className={`rounded-xl px-6 py-2.5 text-sm font-medium transition-all duration-200 ${
                mode === "multiple"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Multiple Mode
            </button>
          </div>
          <p className="mt-3 text-center text-sm text-slate-500">
            {mode === "single"
              ? "Only one section can be open at a time"
              : "Multiple sections can be open simultaneously"}
          </p>
        </section>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* FAQ Section */}
          <section>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100">
                <svg
                  className="h-4 w-4 text-amber-600"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>
            <Accordion type={mode}>
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} id={faq.id}>
                  <AccordionTrigger id={faq.id} icon="chevron">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent id={faq.id}>
                    <p className="leading-relaxed">{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Features Section */}
          <section>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                <svg
                  className="h-4 w-4 text-emerald-600"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M12 2v4" />
                  <path d="M6.8 6.8 4 4" />
                  <path d="M2 12h4" />
                  <path d="M6.8 17.2 4 20" />
                  <path d="M12 18v4" />
                  <path d="M17.2 17.2 20 20" />
                  <path d="M18 12h4" />
                  <path d="M17.2 6.8 20 4" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                Key Features
              </h2>
            </div>
            <Accordion type={mode}>
              {features.map((feature) => (
                <AccordionItem key={feature.id} id={feature.id}>
                  <AccordionTrigger id={feature.id} icon="plus">
                    {feature.title}
                  </AccordionTrigger>
                  <AccordionContent id={feature.id}>
                    <p className="leading-relaxed">{feature.description}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>

        {/* Nested Accordions Section */}
        <section className="mt-12">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100">
              <svg
                className="h-4 w-4 text-violet-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <path d="M3.27 6.96 12 12.01l8.73-5.05" />
                <path d="M12 22.08V12" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Nested Accordions
              </h2>
              <p className="text-sm text-slate-500">
                Hierarchical content organization with independent nested
                accordions
              </p>
            </div>
          </div>
          <Accordion type="single" className="max-w-2xl">
            {pricingTiers.map((tier) => (
              <AccordionItem key={tier.id} id={tier.id} className="border-t-0">
                <AccordionTrigger id={tier.id} icon="arrow">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-bold text-violet-600">
                      {tier.price}
                    </span>
                    <span className="font-semibold text-slate-900">
                      {tier.name}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent id={tier.id}>
                  <div className="pt-2">
                    <Accordion type="multiple">
                      <AccordionItem id={`${tier.id}-features`} className="border-0 bg-slate-50">
                        <AccordionTrigger
                          id={`${tier.id}-features`}
                          icon="chevron"
                          className="rounded-lg py-3 text-sm font-medium text-slate-700"
                        >
                          View All Features
                        </AccordionTrigger>
                        <AccordionContent id={`${tier.id}-features`}>
                          <ul className="mt-2 space-y-2 text-sm">
                            {tier.features.map((feature, idx) => (
                              <li
                                key={idx}
                                className="flex items-center gap-2 text-slate-600"
                              >
                                <svg
                                  className="h-4 w-4 flex-shrink-0 text-emerald-500"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                >
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                    <button className="mt-4 w-full rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-700">
                      Get Started with {tier.name}
                    </button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Animation Showcase */}
        <section className="mt-12">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100">
              <svg
                className="h-4 w-4 text-rose-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M12 3v18" />
                <path d="m18 9-6-6-6 6" />
                <path d="M6 21h12" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Animation Showcase
              </h2>
              <p className="text-sm text-slate-500">
                Different icon styles with smooth rotation animations
              </p>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Chevron Icons */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="mb-4 text-sm font-semibold text-slate-500 uppercase tracking-wide">
                Chevron
              </h3>
              <Accordion type="single">
                <AccordionItem id="anim-chevron-1" className="border-0 bg-slate-50">
                  <AccordionTrigger id="anim-chevron-1" icon="chevron">
                    Section 1
                  </AccordionTrigger>
                  <AccordionContent id="anim-chevron-1">
                    <p className="text-sm">
                      Chevron rotates 180° when expanded
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem id="anim-chevron-2" className="border-0 bg-slate-50">
                  <AccordionTrigger id="anim-chevron-2" icon="chevron">
                    Section 2
                  </AccordionTrigger>
                  <AccordionContent id="anim-chevron-2">
                    <p className="text-sm">Smooth rotation animation</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Plus Icons */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="mb-4 text-sm font-semibold text-slate-500 uppercase tracking-wide">
                Plus
              </h3>
              <Accordion type="single">
                <AccordionItem id="anim-plus-1" className="border-0 bg-slate-50">
                  <AccordionTrigger id="anim-plus-1" icon="plus">
                    Section 1
                  </AccordionTrigger>
                  <AccordionContent id="anim-plus-1">
                    <p className="text-sm">Plus icon rotates 45° to ×</p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem id="anim-plus-2" className="border-0 bg-slate-50">
                  <AccordionTrigger id="anim-plus-2" icon="plus">
                    Section 2
                  </AccordionTrigger>
                  <AccordionContent id="anim-plus-2">
                    <p className="text-sm">Transforms on expand/collapse</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Arrow Icons */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="mb-4 text-sm font-semibold text-slate-500 uppercase tracking-wide">
                Arrow
              </h3>
              <Accordion type="single">
                <AccordionItem id="anim-arrow-1" className="border-0 bg-slate-50">
                  <AccordionTrigger id="anim-arrow-1" icon="arrow">
                    Section 1
                  </AccordionTrigger>
                  <AccordionContent id="anim-arrow-1">
                    <p className="text-sm">Arrow points down when open</p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem id="anim-arrow-2" className="border-0 bg-slate-50">
                  <AccordionTrigger id="anim-arrow-2" icon="arrow">
                    Section 2
                  </AccordionTrigger>
                  <AccordionContent id="anim-arrow-2">
                    <p className="text-sm">Clean animation feedback</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* Footer Note */}
        <footer className="mt-16 text-center">
          <p className="text-sm text-slate-400">
            Built with React, TypeScript, and Tailwind CSS
          </p>
        </footer>
      </main>
    </div>
  );
}
