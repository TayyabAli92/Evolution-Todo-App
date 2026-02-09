export default function SupportPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Support
          </h1>
          <p className="mt-6 text-xl text-gray-500 max-w-3xl mx-auto">
            Get help with Evolution Todo.
          </p>
        </div>

        <div className="mt-16 space-y-12 lg:space-y-0">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-900">Contact Support</h2>
              <p className="mt-4 text-gray-600">
                Need help? Contact our support team at{' '}
                <a href="mailto:support@evolutiontodo.com" className="text-indigo-600 hover:underline">
                  support@evolutiontodo.com
                </a>
              </p>
              <p className="mt-2 text-gray-600">
                For immediate assistance, check our{' '}
                <a href="/faq" className="text-indigo-600 hover:underline">
                  FAQ
                </a>{' '}
                section.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}