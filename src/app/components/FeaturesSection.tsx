import { Calendar, Users, Clock, Award } from "lucide-react";
import { useNavigate } from "react-router";

export function FeaturesSection() {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div 
          onClick={() => navigate("/features/flexible-dates")}
          className="bg-white p-6 rounded-xl shadow-md text-center cursor-pointer hover:shadow-xl transition-shadow"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Calendar className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="mb-2">Flexible Dates</h4>
          <p className="text-gray-600 text-sm">Choose your perfect timing</p>
        </div>
        <div 
          onClick={() => navigate("/features/small-groups")}
          className="bg-white p-6 rounded-xl shadow-md text-center cursor-pointer hover:shadow-xl transition-shadow"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="mb-2">Small Groups</h4>
          <p className="text-gray-600 text-sm">Intimate experiences</p>
        </div>
        <div 
          onClick={() => navigate("/features/expert-guides")}
          className="bg-white p-6 rounded-xl shadow-md text-center cursor-pointer hover:shadow-xl transition-shadow"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="mb-2">Expert Guides</h4>
          <p className="text-gray-600 text-sm">Local knowledge</p>
        </div>
        <div 
          onClick={() => navigate("/features/best-value")}
          className="bg-white p-6 rounded-xl shadow-md text-center cursor-pointer hover:shadow-xl transition-shadow"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="mb-2">Best Value</h4>
          <p className="text-gray-600 text-sm">Quality guaranteed</p>
        </div>
      </div>
    </section>
  );
}