import { tokenIsCurrent, adminGuard, staffGuard } from './utils/session';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { lazy, Suspense, useEffect, useState } from 'react';
import axiosClient from './api/axiosClient';
import { LanguageProvider } from './context/LanguageContext';
import { CompareProvider } from './context/CompareContext';
import Login from './pages/Login';
import Products from './pages/Products';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';
import CompareDock from './components/CompareDock';

const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Orders = lazy(() => import('./pages/Orders'));
const Cart = lazy(() => import('./pages/Cart'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));
const GroupOrders = lazy(() => import('./pages/GroupOrders'));
const GroupOrderDetail = lazy(() => import('./pages/GroupOrderDetail'));
const Compare = lazy(() => import('./pages/Compare'));
const GiftFinder = lazy(() => import('./pages/GiftFinder'));
const Account = lazy(() => import('./pages/Account'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'));
const AdminCustomers = lazy(() => import('./pages/admin/AdminCustomers'));
const AdminCategories = lazy(() => import('./pages/admin/AdminCategories'));
const AdminCoupons = lazy(() => import('./pages/admin/AdminCoupons'));
const AdminPayments = lazy(() => import('./pages/admin/AdminPayments'));
const AdminReviews = lazy(() => import('./pages/admin/AdminReviews'));
const AdminReports = lazy(() => import('./pages/admin/AdminReports'));
const AdminGroupOrders = lazy(() => import('./pages/admin/AdminGroupOrders'));
const AdminStaff = lazy(() => import('./pages/admin/AdminStaff'));
const AdminStaffTasks = lazy(() => import('./pages/admin/AdminStaffTasks'));
const AdminStaffApprovals = lazy(() => import('./pages/admin/AdminStaffApprovals'));
const AdminStaffLogs = lazy(() => import('./pages/admin/AdminStaffLogs'));
const StaffApply = lazy(() => import('./pages/staff/StaffApply'));
const StaffLayout = lazy(() => import('./pages/staff/StaffLayout'));
const StaffDashboard = lazy(() => import('./pages/staff/StaffDashboard'));
const StaffTasks = lazy(() => import('./pages/staff/StaffTasks'));
const StaffApprovals = lazy(() => import('./pages/staff/StaffApprovals'));
const StaffProfile = lazy(() => import('./pages/staff/StaffProfile'));

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  return tokenIsCurrent(token) ? children : <Navigate to="/" replace />;
}

function AdminRoute({ children }) {
  // The rule lives in utils/session so it can be tested: reading the role from
  // localStorage is what used to dump an admin on the customer catalogue every
  // time the page was refreshed.
  const blocked = adminGuard(localStorage.getItem('token'), localStorage.getItem('role'));
  return blocked ? <Navigate to={blocked} replace /> : children;
}

/** Joins a group from a shared invite link, then lands on the group page. */
function JoinViaLink() {
  const { inviteCode } = useParams();
  const [state, setState] = useState('joining');
  useEffect(() => {
    axiosClient.post('/group-orders/join', { code: inviteCode })
      .then((res) => {
        window.location.assign(`/group-orders/${res.data.id}`);
      })
      .catch(() => setState('failed'));
  }, [inviteCode]);
  if (state === 'failed') return <Navigate to="/group-orders" replace />;
  return <p className="max-w-[1320px] mx-auto px-6 py-16">…</p>;
}

function StaffRoute({ children }) {
  const blocked = staffGuard(localStorage.getItem('token'), localStorage.getItem('role'));
  return blocked ? <Navigate to={blocked} replace /> : children;
}

function App() {
  return (
    <LanguageProvider>
      <CompareProvider>
        <BrowserRouter>
          <Header />
          <main className="min-h-[70vh]">
            <Suspense fallback={<p role="status" className="container-x py-16">Loading…</p>}>
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/gift-finder" element={<ProtectedRoute><GiftFinder /></ProtectedRoute>} />
              <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
                <Route index element={<AdminDashboard />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="customers" element={<AdminCustomers />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="coupons" element={<AdminCoupons />} />
                <Route path="payments" element={<AdminPayments />} />
                <Route path="reviews" element={<AdminReviews />} />
                <Route path="reports" element={<AdminReports />} />
                <Route path="group-orders" element={<AdminGroupOrders />} />
                <Route path="staff" element={<AdminStaff />} />
                <Route path="staff/tasks" element={<AdminStaffTasks />} />
                <Route path="staff/approvals" element={<AdminStaffApprovals />} />
                <Route path="staff/logs" element={<AdminStaffLogs />} />
              </Route>
              <Route path="/staff/apply" element={<StaffApply />} />
              <Route path="/staff" element={<StaffRoute><StaffLayout /></StaffRoute>}>
                <Route index element={<Navigate to="/staff/dashboard" replace />} />
                <Route path="dashboard" element={<StaffDashboard />} />
                <Route path="tasks" element={<StaffTasks />} />
                <Route path="approvals" element={<StaffApprovals />} />
                <Route path="profile" element={<StaffProfile />} />
              </Route>
              <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
              <Route path="/group-orders" element={<ProtectedRoute><GroupOrders /></ProtectedRoute>} />
              <Route path="/group-orders/:id" element={<ProtectedRoute><GroupOrderDetail /></ProtectedRoute>} />
              <Route path="/group-orders/join/:inviteCode" element={<ProtectedRoute><JoinViaLink /></ProtectedRoute>} />
              <Route path="/wishlist" element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
              <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/account" element={<ProtectedRoute><Account /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            </Suspense>
          </main>
          <Footer />
          {/* Site-wide, so it is reachable from every page including checkout. */}
          <ChatAssistant />
          <CompareDock />
        </BrowserRouter>
      </CompareProvider>
    </LanguageProvider>
  );
}

export default App;