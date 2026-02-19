import { createBrowserRouter, RouterProvider, Link, Outlet } from "react-router";
import { CustomerList, customerListLoader } from "@/features/customers/customer-list";
import { CustomerNew, customerNewAction } from "@/features/customers/customer-new";
import { CustomerDetail, customerDetailLoader, customerDeleteAction } from "@/features/customers/customer-detail";
import { CustomerEdit, customerEditLoader, customerEditAction } from "@/features/customers/customer-edit";

function Layout() {
  return (
    <div className="bg-gray-900 min-h-dvh">

      <nav className="bg-gray-800 p-4 mb-8">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="text-white font-bold text-xl">React SPA Sample</Link>
          <ul className="flex space-x-4">
            <li>
              <Link to="/customers" className="text-gray-300 hover:text-white">Customer List</Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="container mx-auto px-4 flex items-center justify-center min-h-[80vh]">
        <div className="bg-white shadow-md rounded-lg p-8">
          <Outlet />
        </div>
      </div>

    </div>
  );
}

const Home = () => <h1>ホーム</h1>;

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/customers", element: <CustomerList />, loader: customerListLoader },
      { path: "/customers/new", element: <CustomerNew />, action: customerNewAction },
      { path: "/customers/:email", element: <CustomerDetail />, loader: customerDetailLoader, action: customerDeleteAction },
      { path: "/customers/:email/edit", element: <CustomerEdit />, loader: customerEditLoader, action: customerEditAction },
    ],
  },
]);

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;
