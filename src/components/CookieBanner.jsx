import { useState, useEffect } from "react";

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [consent, setConsent] = useState(null); // "accepted" | "rejected" | null
  const [isVisible, setIsVisible] = useState(false); // for smooth animation

  useEffect(() => {
    const savedConsent = localStorage.getItem("cookieConsent");

    if (!savedConsent) {
      setShowBanner(true);
      // Delay visibility slightly for animation
      setTimeout(() => setIsVisible(true), 50);
    } else {
      setConsent(savedConsent);
      if (savedConsent === "accepted") enableAnalytics();
    }
  }, []);

  const enableAnalytics = () => {
    // ✅ Add your Google Analytics / tracking code initialization here
    console.log("Analytics enabled");
  };

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setConsent("accepted");
    setIsVisible(false);
    setTimeout(() => setShowBanner(false), 300); // close after animation
    enableAnalytics();
  };

  const handleReject = () => {
    localStorage.setItem("cookieConsent", "rejected");
    setConsent("rejected");
    setIsVisible(false);
    setTimeout(() => setShowBanner(false), 300); // close after animation
  };

  if (!showBanner) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 w-full flex justify-center items-center z-50 p-4 
        bg-black/50 backdrop-blur-sm transition-all duration-500 ease-in-out
        ${isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
    >
      <div className="max-w-3xl w-full md:rounded-xl rounded-lg bg-white dark:bg-gray-900 shadow-2xl border border-gray-300 dark:border-gray-700 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-700 dark:text-gray-200 text-center md:text-left">
          We use cookies to improve your experience and analyze website traffic. 
          By continuing to use our site, you consent to our use of cookies.{" "}
          <a href="/privacypolicy" className="text-primary font-semibold underline">
            Learn More
          </a>
        </p>

        <div className="flex gap-3">
          <button
            onClick={handleAccept}
            className="bg-primary text-white font-semibold px-4 py-2 rounded-md hover:bg-primary/90 transition"
          >
            Accept
          </button>
          <button
            onClick={handleReject}
            className="bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-100 font-semibold px-4 py-2 rounded-md hover:bg-gray-300 dark:hover:bg-gray-700 transition"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
