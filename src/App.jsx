import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PhoneFrame, SplashScreen } from './components/common';
import { CaregiverLayout } from './layouts/CaregiverLayout';
import { FamilyLayout } from './layouts/FamilyLayout';
import { AuthPage } from './pages/AuthPage';
import { LandingPage } from './pages/LandingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import {
  CaregiverAttendancePage,
  CaregiverCarePlanPage,
  CaregiverClientsPage,
  CaregiverCredentialsPage,
  CaregiverEarningsPage,
  CaregiverHomePage,
  CaregiverIncidentPage,
  CaregiverMessagesPage,
  CaregiverMorePage,
  CaregiverProfilePage,
  CaregiverRemindersPage,
  CaregiverSchedulePage,
  CaregiverShiftOffersPage,
  CaregiverVisitDetailsPage,
  CaregiverVisitReportPage,
} from './pages/caregiver';
import {
  FamilyCarePage,
  FamilyCareRecordsPage,
  FamilyHomePage,
  FamilyMessagesPage,
  FamilyMorePage,
  FamilyNotificationsPage,
  FamilyPaymentsPage,
  FamilyProfilePage,
  FamilyRemindersPage,
  FamilySettingsPage,
  FamilyVisitDetailsPage,
  FamilyVisitsPage,
} from './pages/family';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <BrowserRouter>
      <PhoneFrame>
        {showSplash ? (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        ) : (
          <Routes>
            {/* Login / Sign Up Screen */}
            <Route path="/" element={<AuthPage />} />
            {/* Profile Selection Screen */}
            <Route path="/profiles" element={<LandingPage />} />

            {/* Caregiver Application Layout Routes */}
            <Route path="/caregiver" element={<CaregiverLayout />}>
              <Route index element={<Navigate to="/caregiver/home" replace />} />
              <Route path="home" element={<CaregiverHomePage />} />
              <Route path="schedule" element={<CaregiverSchedulePage />} />
              <Route path="visit/:id" element={<CaregiverVisitDetailsPage />} />
              <Route path="visits/:id" element={<CaregiverVisitDetailsPage />} />
              <Route path="visit/:id/report" element={<CaregiverVisitReportPage />} />
              <Route path="attendance" element={<CaregiverAttendancePage />} />
              <Route path="clients" element={<CaregiverClientsPage />} />
              <Route path="clients/:id/care-plan" element={<CaregiverCarePlanPage />} />
              <Route path="incidents/new" element={<CaregiverIncidentPage />} />
              <Route path="messages" element={<CaregiverMessagesPage />} />
              <Route path="shifts" element={<CaregiverShiftOffersPage />} />
              <Route path="earnings" element={<CaregiverEarningsPage />} />
              <Route path="profile" element={<CaregiverProfilePage />} />
              <Route path="profile/credentials" element={<CaregiverCredentialsPage />} />
              <Route path="reminders" element={<CaregiverRemindersPage />} />
              <Route path="more" element={<CaregiverMorePage />} />
            </Route>

            {/* Client / Family Application Layout Routes */}
            <Route path="/family" element={<FamilyLayout />}>
              <Route index element={<Navigate to="/family/home" replace />} />
              <Route path="home" element={<FamilyHomePage />} />
              <Route path="visits" element={<FamilyVisitsPage />} />
              <Route path="visits/:id" element={<FamilyVisitDetailsPage />} />
              <Route path="visit/:id" element={<FamilyVisitDetailsPage />} />
              <Route path="care" element={<FamilyCarePage />} />
              <Route path="care-records" element={<FamilyCareRecordsPage />} />
              <Route path="insights" element={<FamilyCarePage defaultTab="insights" />} />
              <Route path="messages" element={<FamilyMessagesPage />} />
              <Route path="notifications" element={<FamilyNotificationsPage />} />
              <Route path="profile" element={<FamilyProfilePage />} />
              <Route path="reminders" element={<FamilyRemindersPage />} />
              <Route path="payments" element={<FamilyPaymentsPage />} />
              <Route path="settings" element={<FamilySettingsPage />} />
              <Route path="more" element={<FamilyMorePage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </PhoneFrame>
    </BrowserRouter>
  );
}
