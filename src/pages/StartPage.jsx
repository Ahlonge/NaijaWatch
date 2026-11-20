import { Link } from "react-router-dom";

export default function StartPage() {
  return (
    <div className="relative min-h-[calc(100dvh-4rem)] w-full overflow-hidden flex flex-col justify-between">
      {/* Background Image */}
      <img
        src="/hero-bg.png"
        alt="Background"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-xs" />

      {/* Top Banner: Real-time Live Ticker */}
      <div className="relative z-10 w-full bg-black/40 border-b border-white/10 py-2 px-4 backdrop-blur-md">
        <div className="mx-auto max-w-5xl flex items-center justify-between text-xs text-white/80">
          <div className="flex items-center space-x-2 overflow-hidden">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-emerald-400 uppercase tracking-wider">Live Updates:</span>
            <p className="truncate text-white/90">
              Lagos: Incident verified in Ikeja • Abuja: Security alert clear around Wuse II • Rivers: Roadblock report resolved
            </p>
          </div>
          <span className="hidden sm:inline-block text-white/50 text-[10px] pl-4">36 States Covered</span>
        </div>
      </div>

      {/* Main Content Container */}
      <section className="relative z-10 mx-auto flex max-w-5xl flex-1 flex-col justify-between px-4 py-6 text-center">
        {/* Hero Section Header */}
        <div className="mt-4 flex flex-col items-center lg:mt-8">
          <p className="text-2xl font-extrabold uppercase tracking-[0.2em] text-gold sm:text-3xl">
            NaijaWatch
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Together, We Make Nigeria Safer
          </h1>
          <p className="mx-auto mt-3 max-w-md text-base text-white/90">
            Report incidents in real time to help security agencies respond quickly to crimes and emergencies.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mx-auto my-6 w-full max-w-md space-y-3">
          <Link
            to="/feed"
            className="block rounded-2xl bg-ng-500 py-3 text-center font-semibold text-white transition hover:bg-ng-600 shadow-lg"
          >
            View live reports
          </Link>
          <Link
            to="/report"
            className="block rounded-2xl border border-white/30 bg-black/30 py-3 text-center font-semibold text-white backdrop-blur-md transition hover:bg-black/50"
          >
            Submit a report
          </Link>
          <p className="text-center text-xs text-white/70">
            Works on iOS, Android, and the web. Add to Home Screen for the full app.
          </p>
        </div>

        {/* Impact / Credibility Stats Bar */}
        <div className="mx-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
          <div className="grid grid-cols-3 divide-x divide-white/10 text-center">
            <div className="px-2">
              <p className="text-lg font-bold text-emerald-400 sm:text-xl">1,240+</p>
              <p className="text-[10px] uppercase tracking-wider text-white/70 sm:text-xs">
                Reports Resolved
              </p>
            </div>
            <div className="px-2">
              <p className="text-lg font-bold text-emerald-400 sm:text-xl">36 States</p>
              <p className="text-[10px] uppercase tracking-wider text-white/70 sm:text-xs">
                Active Coverage
              </p>
            </div>
            <div className="px-2">
              <p className="text-lg font-bold text-emerald-400 sm:text-xl">100%</p>
              <p className="text-[10px] uppercase tracking-wider text-white/70 sm:text-xs">
                Anonymous Option
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}