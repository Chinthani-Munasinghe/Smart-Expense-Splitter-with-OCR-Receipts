import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import AppLayout from './components/layout/AppLayout';
import BackToTop from './components/layout/BackToTop';
import NotificationsPage from './pages/11-Notifications/NotificationsPage';
import HelpSupportPage from './pages/12-HelpSupport/HelpSupportPage';
import AboutPage from './pages/13-About/AboutPage';

// Screen 01 - Landing
import LandingPage from './pages/01-Landing/LandingPage';

// Screen 02 - Sign Up
import SignUpPage from './pages/02-Auth/SignUpPage';

// Screens 03-05 - Onboarding
import OnboardingStep1 from './pages/03-Onboarding/OnboardingStep1';
import OnboardingStep2 from './pages/03-Onboarding/OnboardingStep2';
import OnboardingStep3 from './pages/03-Onboarding/OnboardingStep3';

// Screen 06 - Dashboard
import DashboardPage from './pages/04-Dashboard/DashboardPage';

// Screens 07-08 - Groups
import GroupsListPage from './pages/05-Groups/GroupsListPage';
import CreateGroupPage from './pages/05-Groups/CreateGroupPage';
import GroupOverviewPage from './pages/05-Groups/GroupOverviewPage';

// Screens 09, 16 - Expenses
import AddExpensePage from './pages/06-Expenses/AddExpensePage';
import ExpenseDetailsPage from './pages/06-Expenses/ExpenseDetailsPage';

// Screens 10-15 - Receipt & OCR
import ReceiptUploadPage from './pages/07-ReceiptOCR/ReceiptUploadPage';
import OCRProcessingPage from './pages/07-ReceiptOCR/OCRProcessingPage';
import RawOCRReviewPage from './pages/07-ReceiptOCR/RawOCRReviewPage';
import CorrectedReviewPage from './pages/07-ReceiptOCR/CorrectedReviewPage';
import ItemAssignmentPage from './pages/07-ReceiptOCR/ItemAssignmentPage';
import SplitSummaryPage from './pages/07-ReceiptOCR/SplitSummaryPage';

// Screens 17-21 - Settlement & Balances
import BalancesPage from './pages/08-Settlement/BalancesPage';
import SmartSettlementPage from './pages/08-Settlement/SmartSettlementPage';
import SettleUpPage from './pages/08-Settlement/SettleUpPage';
import ConfirmSettlementPage from './pages/08-Settlement/ConfirmSettlementPage';
import SettlementSuccessPage from './pages/08-Settlement/SettlementSuccessPage';

// Screen 22 - History
import HistoryPage from './pages/09-History/HistoryPage';
import SettingsPage from './pages/10-Settings/SettingsPage';

// Helper component to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <ScrollToTop />
      <BackToTop />
      <Routes>
        {/* Screen 01 - Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Screen 02 - Authentication (Sign Up & Login) */}
        <Route path="/signup" element={<SignUpPage defaultMode="signup" />} />
        <Route path="/login" element={<SignUpPage defaultMode="login" />} />

        {/* Screens 03, 04, 05 - Onboarding Flow */}
        <Route path="/onboarding" element={<Navigate to="/onboarding/1" replace />} />
        <Route path="/onboarding/1" element={<OnboardingStep1 />} />
        <Route path="/onboarding/2" element={<OnboardingStep2 />} />
        <Route path="/onboarding/3" element={<OnboardingStep3 />} />

        {/* Authenticated / Core App Flow wrapped in AppLayout */}
        <Route element={<AppLayout />}>
          {/* Screen 06 - Dashboard */}
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Screens 07, 08 - Group Flow */}
          <Route path="/groups" element={<GroupsListPage />} />
          <Route path="/groups/create" element={<CreateGroupPage />} />
          <Route path="/groups/:groupId" element={<GroupOverviewPage />} />

          {/* Screen 09 - Add Expense */}
          <Route path="/expenses" element={<Navigate to="/expenses/add" replace />} />
          <Route path="/expenses/add" element={<AddExpensePage />} />

          {/* Screens 10-15 - Receipt OCR Flow */}
          <Route path="/receipt/upload" element={<ReceiptUploadPage />} />
          <Route path="/receipt/processing" element={<OCRProcessingPage />} />
          <Route path="/receipt/raw-review" element={<RawOCRReviewPage />} />
          <Route path="/receipt/corrected-review" element={<CorrectedReviewPage />} />
          <Route path="/receipt/item-assignment" element={<ItemAssignmentPage />} />
          <Route path="/receipt/split-summary" element={<SplitSummaryPage />} />

          {/* Screen 16 - Expense Details */}
          <Route path="/expenses/:expenseId" element={<ExpenseDetailsPage />} />

          {/* Screens 17-21 - Balances & Settlement Flow */}
          <Route path="/balances" element={<BalancesPage />} />
          <Route path="/settlement/smart" element={<SmartSettlementPage />} />
          <Route path="/settlement/settle" element={<SettleUpPage />} />
          <Route path="/settlement/confirm" element={<ConfirmSettlementPage />} />
          <Route path="/settlement/success" element={<SettlementSuccessPage />} />

          {/* Screen 22 - History */}
          <Route path="/history" element={<HistoryPage />} />

          {/* Screen 23 - Settings */}
          <Route path="/settings" element={<SettingsPage />} />
        

        {/* Screen 24 - Notifications */}
        <Route path="/notifications" element={<NotificationsPage />} />

        <Route path="/help" element={<HelpSupportPage />} />
        <Route path="/about" element={<AboutPage />} />
        
        </Route>

    

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  );
}
