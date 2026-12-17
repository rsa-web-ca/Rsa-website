import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import DisclaimerModal from "./DisclaimerModal";

export default function Layout() {
  const location = useLocation();
  // Matched the way the router matches it: any case, with or without a trailing slash.
  const isPrivacyPolicy = location.pathname.replace(/\/+$/, "").toLowerCase() === "/privacy-policy";
  return (
    <div className="flex min-h-dvh flex-col">
      {/* The privacy policy is a legal notice that anyone, Meta's app reviewers included,
          must be able to read without first answering the disclaimer. */}
      {!isPrivacyPolicy && <DisclaimerModal />}
      <ScrollToTop />
      <Header />
      <main id="main" className="flex-1">
        {/* key forces remount on route change, replaying the CSS animation */}
        <div key={location.pathname} className="page-transition">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
