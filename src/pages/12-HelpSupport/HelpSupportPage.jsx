
import { useState } from "react";
import {
  Headphones,
  BookOpen,
  MessageCircleQuestion,
  ChevronDown,
  ChevronUp,
  FileText,
  ArrowRight,
  Sparkles,
  Search,
  CircleHelp,
  Users,
  Receipt,
  Wallet,
  ScanLine,
  Mail,
  ExternalLink,
  LifeBuoy,
  Lightbulb,
} from "lucide-react";

const faqs = [
  {
    question: "What is SmartSplit?",
    answer:
      "SmartSplit helps you manage shared expenses, split bills with friends, track balances, and settle payments easily.",
    icon: CircleHelp,
  },
  {
    question: "How do I create a group?",
    answer:
      "Open the Groups page, click Create Group, enter a group name, add your members, and save your group.",
    icon: Users,
  },
  {
    question: "How do I add a shared expense?",
    answer:
      "Go to Expenses, select Add Expense, enter the expense details, choose the group and participants, then save.",
    icon: Receipt,
  },
  {
    question: "Can I scan and upload receipts?",
    answer:
      "Open the receipt scanning feature and upload a supported receipt image. Review the extracted details before saving.",
    icon: ScanLine,
  },
  {
    question: "How do I settle a balance?",
    answer:
      "Visit the Balances page to check who owes money. Select the relevant balance and follow the settlement process.",
    icon: Wallet,
  },
];

const resources = [
  { title: "Getting Started", icon: BookOpen },
  { title: "Expense Splitting Guide", icon: Receipt },
  { title: "Receipt OCR Guide", icon: ScanLine },
  { title: "Settlement Guide", icon: Wallet },
];

function HelpCard({ icon: Icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group flex min-h-[112px] items-center gap-4 rounded-2xl border border-purple-100 bg-white/90 p-4 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg"
    >
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600 transition group-hover:scale-105">
        <Icon size={31} strokeWidth={1.8} />
      </div>

      <div>
        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
          {title}
        </h3>
        <p className="mt-1 text-sm leading-5 text-slate-500">
          {description}
        </p>
      </div>
    </button>
  );
}

export default function HelpSupportPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [search, setSearch] = useState("");

  const filteredFaqs = faqs.filter((faq) =>
    `${faq.question} ${faq.answer}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const scrollToFaq = () => {
    document
      .getElementById("faq-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleResourceClick = (title) => {
    // Connect these buttons to your guide pages when they are available.
    alert(`${title} will be available here soon.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f5ff] via-[#f4edff] to-[#fff4fc] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1500px] space-y-6">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-medium text-purple-600">
            Personal Workspace
          </span>
          <span className="text-purple-300">/</span>
          <span className="font-bold text-slate-900">
            Help &amp; Support
          </span>
        </div>

        {/* Hero Section */}
        <section className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-r from-[#5423a5] via-[#852ce0] to-[#c13de5] px-6 py-8 text-white shadow-lg shadow-purple-200/70 sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute -right-10 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute bottom-[-100px] right-[25%] h-56 w-56 rounded-full bg-pink-400/30 blur-3xl" />

          <div className="relative z-10 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/15 shadow-inner sm:flex">
                <Headphones size={43} strokeWidth={1.7} />
              </div>

              <div className="max-w-2xl">
                <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-purple-100">
                  <Sparkles size={17} />
                  Need help?
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                  Help &amp; Support
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-purple-50 sm:text-base">
                  Find answers, learn how to use SmartSplit, or get in touch
                  with our support team.
                </p>

                {/* Search */}
                <div className="mt-6 flex max-w-[610px] items-center gap-3 rounded-full border border-white/70 bg-white p-2 pl-5 shadow-lg">
                  <Search className="shrink-0 text-purple-500" size={21} />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setOpenFaq(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") scrollToFaq();
                    }}
                    placeholder="Search for help, guides or issues..."
                    className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                    aria-label="Search help topics"
                  />

                  <button
                    onClick={scrollToFaq}
                    aria-label="Search FAQs"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-purple-700 to-purple-500 text-white transition hover:scale-105"
                  >
                    <Search size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Hero illustration */}
            <div className="hidden min-w-[180px] items-center justify-center lg:flex">
              <div className="relative flex h-44 w-52 items-center justify-center">
                <div className="absolute inset-4 rounded-full bg-white/10 blur-xl" />
                <div className="relative flex h-36 w-40 rotate-[-4deg] items-center justify-center rounded-3xl border-2 border-white/60 bg-white/15 shadow-2xl backdrop-blur-sm">
                  <div className="flex h-24 w-28 items-center justify-center rounded-2xl border border-white/50 bg-purple-950/25">
                    <span className="text-7xl font-black text-white">?</span>
                  </div>
                </div>

                <div className="absolute right-0 top-3 flex h-12 w-16 items-center justify-center rounded-2xl bg-white text-purple-600 shadow-lg">
                  <MessageCircleQuestion size={29} />
                </div>

                <div className="absolute bottom-5 left-0 flex h-10 w-14 items-center justify-center rounded-xl bg-white/90 text-purple-600 shadow-lg">
                  <span className="text-xl font-bold">•••</span>
                </div>

                <Sparkles
                  className="absolute left-1 top-4 text-pink-200"
                  size={22}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Main shortcut cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <HelpCard
            icon={BookOpen}
            title="User Guides"
            description="Step-by-step instructions"
            onClick={() => handleResourceClick("User Guides")}
          />

          <HelpCard
            icon={MessageCircleQuestion}
            title="FAQs"
            description="Common questions and answers"
            onClick={scrollToFaq}
          />

          <HelpCard
            icon={Headphones}
            title="Contact Support"
            description="Get help from our team"
            onClick={() => {
              document
                .getElementById("contact-support")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </section>

        {/* FAQ + Quick Help */}
        <section className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(290px,0.9fr)]">
          {/* FAQ Panel */}
          <div
            id="faq-section"
            className="scroll-mt-6 rounded-[26px] border border-purple-200/80 bg-white/80 p-4 shadow-lg shadow-purple-100/80 sm:p-7"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600">
                <BookOpen size={24} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  Frequently Asked Questions
                </h2>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Find quick answers to common questions.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {filteredFaqs.map((faq, index) => {
                const Icon = faq.icon;
                const isOpen = openFaq === index;

                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-2xl border transition duration-200 ${
                      isOpen
                        ? "border-purple-300 bg-purple-50/80 shadow-sm"
                        : "border-purple-100 bg-white hover:border-purple-200"
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center gap-3 px-4 py-4 text-left sm:px-5"
                      aria-expanded={isOpen}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                        <Icon size={19} />
                      </span>

                      <span className="flex-1 text-sm font-bold text-slate-900 sm:text-base">
                        {faq.question}
                      </span>

                      {isOpen ? (
                        <ChevronUp
                          className="shrink-0 text-purple-600"
                          size={21}
                        />
                      ) : (
                        <ChevronDown
                          className="shrink-0 text-purple-500"
                          size={21}
                        />
                      )}
                    </button>

                    {isOpen && (
                      <div className="border-t border-purple-100 px-5 py-4 pl-[68px] text-sm leading-6 text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredFaqs.length === 0 && (
                <div className="rounded-2xl border border-dashed border-purple-200 bg-purple-50/60 px-5 py-10 text-center">
                  <Search
                    className="mx-auto mb-3 text-purple-400"
                    size={30}
                  />
                  <p className="font-bold text-slate-800">
                    No matching questions found
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Try another search term.
                  </p>
                  <button
                    onClick={() => setSearch("")}
                    className="mt-4 rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Help Panel */}
          <aside className="space-y-5">
            <div className="overflow-hidden rounded-[26px] bg-gradient-to-br from-[#6526c4] via-[#9634df] to-[#d14de7] p-5 text-white shadow-lg shadow-purple-200/80 sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <Lightbulb size={26} />
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold">Quick Help</h2>
                  <p className="mt-1 text-sm text-purple-100">
                    Helpful guides for you
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/50 bg-white/95 text-slate-900 shadow-md">
                {resources.map((resource, index) => {
                  const Icon = resource.icon;

                  return (
                    <button
                      key={resource.title}
                      onClick={() => handleResourceClick(resource.title)}
                      className={`flex w-full items-center gap-3 px-4 py-4 text-left transition hover:bg-purple-50 ${
                        index !== resources.length - 1
                          ? "border-b border-purple-100"
                          : ""
                      }`}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                        <Icon size={21} />
                      </span>

                      <span className="flex-1 text-sm font-bold sm:text-base">
                        {resource.title}
                      </span>

                      <ArrowRight
                        size={19}
                        className="shrink-0 text-purple-500"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contact card */}
            <div
              id="contact-support"
              className="rounded-[26px] border border-purple-200 bg-white/90 p-5 shadow-md shadow-purple-100 sm:p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600">
                <LifeBuoy size={26} />
              </div>

              <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                Still need help?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                If you cannot find an answer, contact your SmartSplit support
                team for further assistance.
              </p>

              <button
                onClick={() =>
                  (window.location.href =
                    "mailto:support@smartsplit.example")
                }
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-700 to-purple-500 px-4 py-3 font-semibold text-white shadow-md shadow-purple-200 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Mail size={18} />
                Contact Support
                <ExternalLink size={16} />
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                Update the support email before using this button.
              </p>
            </div>
          </aside>
        </section>

        {/* Footer */}
        <footer className="border-t border-purple-100 py-5 text-center">
          <p className="text-sm text-slate-500">
            Need a hand with SmartSplit?{" "}
            <button
              onClick={scrollToFaq}
              className="font-semibold text-purple-600 hover:text-purple-800"
            >
              Explore the FAQs
            </button>
          </p>
          <p className="mt-2 text-xs text-slate-400">
            SmartSplit · Help &amp; Support
          </p>
        </footer>
      </div>
    </div>
  );
}
