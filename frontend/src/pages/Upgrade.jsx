import { Crown, CheckCircle } from "lucide-react";

const Upgrade = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg max-w-2xl w-full p-10">

        <div className="flex items-center justify-center mb-6">
          <div className="bg-yellow-100 p-4 rounded-full">
            <Crown className="text-yellow-500" size={40} />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-center">
          Upgrade to Premium
        </h1>

        <p className="text-center text-gray-500 mt-3">
          Unlock all premium features and supercharge your productivity.
        </p>

        <div className="mt-10 space-y-4">

          <div className="flex items-center gap-3">
            <CheckCircle className="text-green-500" />
            <span>Unlimited Habits</span>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle className="text-green-500" />
            <span>Advanced Analytics</span>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle className="text-green-500" />
            <span>CSV Export</span>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle className="text-green-500" />
            <span>Future Premium Features</span>
          </div>

        </div>

        <button
          className="w-full mt-10 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Upgrade Now
        </button>

      </div>
    </div>
  );
};

export default Upgrade;