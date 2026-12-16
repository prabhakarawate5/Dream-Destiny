import { Navigate, useLocation } from "react-router";

// Old generic category page: send visitors to the dedicated page for that category.
const MAP: Record<string, string> = {
  "Mountain Adventures": "/category/mountain",
  "Beach Retreats": "/category/beach",
  "City Escapes": "/category/city",
  "Cultural Tours": "/category/city",
  "Water Activities": "/category/adventure",
  "Photography Tours": "/category/mountain",
};

export default function CategoryDetail() {
  const name = new URLSearchParams(useLocation().search).get("name") || "";
  return <Navigate to={MAP[name] || "/categories"} replace />;
}
