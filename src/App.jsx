import ImageUpload from "./components/ImageUpload";
import logo from "./assets/dvk.jpg";

function App() {
  return (
    <div
      className="min-h-screen w-full text-slate-900"
      style={{
        backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.26), rgba(255, 255, 255, 0.56)), url('/doc.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundColor: "#f8fafc",
      }}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
      >
        Skip to main content
      </a>
      <div className="w-full min-h-screen px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col">
        <header className="text-center mb-8 sm:mb-12">
          <img
            src={logo}
            alt="DVK Pharmaceuticals logo"
            width="160"
            height="160"
            className="h-16 sm:h-20 w-auto mx-auto mb-4 sm:mb-6 rounded-xl shadow-sm"
            fetchPriority="high"
          />

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold mb-3 sm:mb-4 tracking-tight text-pretty">
            Pharmaceutical Label Extractor
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto font-normal">
            Extract structured medication details from product labels with AI.
          </p>
        </header>

        <div className="flex gap-2 sm:gap-3 justify-center flex-wrap mb-10">
          {[
            "PDF Support",
            "Image Processing",
            "Secure Handling",
            "Vision Model",
          ].map((tag) => (
            <span
              key={tag}
              className="bg-teal-50 border border-teal-100 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm text-teal-900"
            >
              {tag}
            </span>
          ))}
        </div>

        <main id="main" className="flex-1">
          <ImageUpload />
        </main>

        <footer className="mt-auto text-center text-slate-500 text-xs sm:text-sm mt-12">
          <p>Powered by DVK Pvt. Ltd.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
