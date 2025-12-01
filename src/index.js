export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">🏠 House Rent System</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-24 text-center px-5">
        <h2 className="text-4xl font-bold mb-4">Smart House Rent Calculation</h2>
        <p className="text-lg max-w-2xl mx-auto">
          Calculate rent, utilities, bills, and roommate sharing with one simple system.
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow hover:bg-gray-100">
          Get Started
        </button>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-10">
        <FeatureCard
          title="Rent Calculator"
          desc="Automatically calculate monthly rent & room sharing amounts."
        />
        <FeatureCard
          title="Utility Bills"
          desc="Add gas, electricity, water & divide fairly among tenants."
        />
        <FeatureCard
          title="History Tracking"
          desc="Keep records of previous months in a clean dashboard."
        />
      </section>

      {/* Info Section */}
      <section className="px-10 py-16 text-center bg-white shadow-inner">
        <h3 className="text-3xl font-semibold mb-4">Why Use This System?</h3>
        <p className="text-gray-600 max-w-3xl mx-auto">
          No more manual calculations. No more arguments.  
          Our system helps roommates or tenants manage rent distribution easily,
          transparently, and without confusion.
        </p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-200 mt-10">
        <p className="text-gray-600">© {new Date().getFullYear()} House Rent System</p>
      </footer>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-xl font-semibold mb-2 text-blue-600">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
