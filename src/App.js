export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header Section */}
      <header className="bg-blue-600 text-white p-5 shadow-lg">
        <h1 className="text-3xl font-bold text-center">
          House Rent Calculation System
        </h1>
      </header>

      {/* Hero Section */}
      <section className="text-center py-16 px-5 bg-white shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">
          Easily Calculate Your House Rent & Utility Costs
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          A simple and efficient system to calculate room rent, utilities, shared bills, 
          and monthly expenses.
        </p>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
        <FeatureCard title="Rent Calculator" desc="Calculate rent automatically" />
        <FeatureCard title="Utility Costs" desc="Add gas, water, electricity bills" />
        <FeatureCard title="Room Sharing" desc="Divide rent among roommates" />
      </section>

      {/* Footer */}
      <footer className="text-center py-5 bg-gray-200 mt-10">
        <p className="text-gray-600">© 2025 House Rent System</p>
      </footer>
    </div>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-500">{desc}</p>
    </div>
  );
}
