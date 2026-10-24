
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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
    <div className="space-y-4 sm:space-y-5">
      <div className="mx-auto max-w-6xl space-y-4">

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Link to="/dashboard" className="hover:text-indigo-600 transition-colors cursor-pointer">
            Personal workspace
          </Link>
          <span className="text-slate-300">/</span>
          <Link to="/help" className="font-semibold text-slate-700 hover:text-indigo-600 transition-colors cursor-pointer">
            Help & Support
          </Link>
        </div>

        {/* Page heading */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-indigo-600">
              <HelpCircle size={22} />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                Help & Support
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Find answers and learn how to use SmartSplit.
              </p>
            </div>
          </div>
        </div>

        {/* Welcome banner */}
        <div className="rounded-2xl bg-gradient-to-r from-indigo-700 to-violet-600 p-4 sm:p-5 text-white shadow-2xs">
          <h2 className="text-lg sm:text-xl font-bold">
            How can we help you?
          </h2>
          <p className="mt-1 text-xs text-indigo-100">
            Search common questions or explore the help topics below.
          </p>

          <div className="mt-3.5 flex max-w-xl items-center gap-2.5 rounded-xl bg-white px-3.5 py-2 text-slate-500">
            <Search size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenFAQ(null);
              }}
              placeholder="Search for help..."
              className="w-full bg-transparent text-xs text-slate-800 outline-none"
            />
          </div>
        </div>

        {/* Help topic cards */}
        <h2 className="text-base font-bold text-slate-900">
          Browse help topics
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => {
            const Icon = topic.icon;

            return (
              <div
                key={topic.title}
                className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-xs"
              >
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-indigo-600">
                  <Icon size={18} />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  {topic.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {topic.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* FAQ section */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Answers to common questions about SmartSplit.
            </p>
          </div>

          <div className="space-y-2">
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
                    className="flex w-full items-center justify-between gap-4 p-3 text-left hover:bg-slate-50 cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50 px-3.5 py-3 text-xs leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFAQs.length === 0 && (
              <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
                No matching questions found. Try another search.
              </p>
            )}
          </div>
        </div>

        {/* Contact section */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
          <h2 className="text-base font-bold text-slate-900">
            Still need help?
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Explore the available support options.
          </p>

          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5 sm:p-4">
              <div className="rounded-lg bg-violet-100 p-2 text-indigo-600 shrink-0">
                <BookOpen size={18} />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-semibold text-slate-900">
                  Help Centre
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                  Read the FAQs above for guidance on common tasks.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5 sm:p-4">
              <div className="rounded-lg bg-violet-100 p-2 text-indigo-600 shrink-0">
                <MessageCircle size={18} />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-semibold text-slate-900">
                  Contact Support
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                  Contact support when a suitable support contact is configured for your application.
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <Mail size={14} />
                  <span>Support contact not configured</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-[11px] text-slate-400">
          SmartSplit Help Centre
        </p>
      </div>
    </div>
  );
}
