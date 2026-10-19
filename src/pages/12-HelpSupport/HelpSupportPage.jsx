
import React, { useState } from 'react';
import {
  HelpCircle,
  Search,
  MessageCircle,
  Mail,
  ChevronDown,
  BookOpen,
  Users,
  Receipt,
  CreditCard,
  ShieldCheck
} from 'lucide-react';

const faqs = [
  {
    question: 'How do I create a group?',
    answer:
      'Open the Groups page, click Create Group, enter the group details, add members, and save your group.'
  },
  {
    question: 'How do I add a shared expense?',
    answer:
      'Open Expenses, select Add Expense, enter the expense name and amount, choose who paid, select the participants, and save.'
  },
  {
    question: 'How does expense splitting work?',
    answer:
      'You can divide expenses equally or use exact amounts, percentages, shares, or item-based allocation when supported.'
  },
  {
    question: 'How can I settle a balance?',
    answer:
      'Open Balances, review outstanding payments, and select Settle to continue through the settlement process.'
  },
  {
    question: 'How do I scan a receipt?',
    answer:
      'Choose Scan Receipt, upload a supported receipt image or file, and review the extracted information before confirming.'
  },
  {
    question: 'Where can I see previous activities?',
    answer:
      'Open History to review recorded expenses, receipt activity, corrections, and settlements.'
  }
];

const topics = [
  { icon: Users, title: 'Groups', text: 'Create groups and manage members.' },
  { icon: Receipt, title: 'Expenses', text: 'Add expenses and split shared costs.' },
  { icon: CreditCard, title: 'Balances', text: 'Understand debts and settlements.' },
  { icon: ShieldCheck, title: 'Account & Privacy', text: 'Review your account settings and privacy options.' }
];

export default function HelpSupportPage() {
  const [search, setSearch] = useState('');
  const [openFAQ, setOpenFAQ] = useState(null);

  const filteredFAQs = faqs.filter((faq) =>
    `${faq.question} ${faq.answer}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-8">
      <div className="mx-auto max-w-6xl">

        {/* Breadcrumb */}
        <p className="mb-5 text-sm text-slate-500">
          Personal workspace / Help & Support
        </p>

        {/* Page heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-indigo-600">
              <HelpCircle size={30} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Help & Support
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Find answers and learn how to use SmartSplit.
              </p>
            </div>
          </div>
        </div>

        {/* Welcome banner */}
        <div className="mb-7 rounded-2xl bg-gradient-to-r from-indigo-700 to-violet-600 p-7 text-white shadow-sm">
          <h2 className="text-2xl font-bold">
            How can we help you?
          </h2>
          <p className="mt-2 text-sm text-indigo-100">
            Search common questions or explore the help topics below.
          </p>

          <div className="mt-5 flex max-w-2xl items-center gap-3 rounded-xl bg-white px-4 py-3 text-slate-500">
            <Search size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenFAQ(null);
              }}
              placeholder="Search for help..."
              className="w-full bg-transparent text-sm text-slate-800 outline-none"
            />
          </div>
        </div>

        {/* Help topic cards */}
        <h2 className="mb-4 text-xl font-bold text-slate-900">
          Browse help topics
        </h2>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => {
            const Icon = topic.icon;

            return (
              <div
                key={topic.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-indigo-600">
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-slate-900">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {topic.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* FAQ section */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Answers to common questions about SmartSplit.
            </p>
          </div>

          <div className="space-y-3">
            {filteredFAQs.map((faq, index) => {
              const isOpen = openFAQ === faq.question;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-slate-200"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFAQ(isOpen ? null : faq.question)
                    }
                    className="flex w-full items-center justify-between gap-4 p-4 text-left hover:bg-slate-50"
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFAQs.length === 0 && (
              <p className="rounded-xl bg-slate-50 p-5 text-sm text-slate-500">
                No matching questions found. Try another search.
              </p>
            )}
          </div>
        </div>

        {/* Contact section */}
        <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
          <h2 className="text-xl font-bold text-slate-900">
            Still need help?
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Explore the available support options.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-4 rounded-xl bg-slate-50 p-5">
              <div className="rounded-xl bg-violet-100 p-3 text-indigo-600">
                <BookOpen size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">
                  Help Centre
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Read the FAQs above for guidance on common tasks.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl bg-slate-50 p-5">
              <div className="rounded-xl bg-violet-100 p-3 text-indigo-600">
                <MessageCircle size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">
                  Contact Support
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Contact support when a suitable support contact is configured for your application.
                </p>
                <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  <Mail size={16} />
                  <span>Support contact not configured</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          SmartSplit Help Centre
        </p>
      </div>
    </div>
  );
}
