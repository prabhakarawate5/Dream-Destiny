import { LucideIcon, ArrowRight } from "lucide-react";

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function CategoryCard({ icon: Icon, title, description }: CategoryCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer group hover:-translate-y-2 border border-transparent hover:border-blue-100">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mb-4 group-hover:from-blue-600 group-hover:to-indigo-600 transition-all duration-500 transform group-hover:rotate-6 group-hover:scale-110">
        <Icon className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="mb-2 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex items-center gap-2 text-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-2">
        <span className="text-sm font-medium">Explore</span>
        <ArrowRight className="w-4 h-4" />
      </div>
    </div>
  );
}