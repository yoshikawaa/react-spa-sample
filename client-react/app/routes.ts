import { type RouteConfig, route, index } from "@react-router/dev/routes";

export default [
  index("routes/login.tsx"),
  route("customers", "routes/customer-list.tsx"),
  route("customers/new", "routes/customer-new.tsx"),
  route("customers/:email", "routes/customer-detail.tsx"),
  route("customers/:email/edit", "routes/customer-edit.tsx"),
] satisfies RouteConfig;
