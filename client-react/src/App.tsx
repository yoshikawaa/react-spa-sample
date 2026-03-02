import type { ReactNode } from "react";
import { createBrowserRouter, RouterProvider, useRouteError, isRouteErrorResponse, useNavigate, Link, Outlet } from "react-router";
import { ApiError } from "@/components/types/api-error";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Login, loginAction } from "@/features/auth/login"
import { postLogout } from "@/features/auth/api/auth";
import { Button } from "@/components/ui/button";
import { CustomerList, customerListLoader } from "@/features/customers/customer-list";
import { CustomerNew, customerNewAction } from "@/features/customers/customer-new";
import { CustomerDetail, customerDetailLoader, customerDeleteAction } from "@/features/customers/customer-detail";
import { CustomerEdit, customerEditLoader, customerEditAction } from "@/features/customers/customer-edit";

interface LayoutProps {
  children?: ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <AuthProvider>
      <div className="bg-gray-900 min-h-dvh">
        <Header />
        <div className="container mx-auto px-4 flex items-center justify-center min-h-[80vh]">
          <div className="bg-white shadow-md rounded-lg p-8">
            {children ?? <Outlet />}
          </div>
        </div>
      </div>
    </AuthProvider>
  );
}

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await postLogout();
    logout();
    navigate("/");
  };

  return (
    <>
      <nav className="bg-gray-800 p-4 mb-8">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="text-white font-bold text-xl">React SPA Sample</Link>
          <ul className="flex space-x-4 items-center">
            <li>
              <Link to="/customers" className="text-gray-300 hover:text-white">Customer List</Link>
            </li>
            <li className="flex items-center space-x-2">
              {user ? (
                <>
                  <span className="text-gray-300">👤 {user.username}さん</span>
                  <Button onClick={handleLogout} className="py-1 px-3">Logout</Button>
                </>
              ) : (
                <Link to="/login" className="text-gray-300 hover:text-white">Login</Link>
              )}
            </li>
          </ul>
        </div>
      </nav>
    </>
    );
}

function ErrorPage() {
  const error = useRouteError();

  if (error instanceof ApiError) {
    return (
      <div style={{ color: 'red' }}>
        <h1>APIエラーが発生しました</h1>
        <p>ステータス: {error.status}</p>
        <p>メッセージ: {error.message}</p>
      </div>
    );
  }
  if (isRouteErrorResponse(error)) {
    return (
      <div style={{ color: 'red' }}>
        <h1>エラーが発生しました</h1>
        <p>ステータス: {error.status}</p>
        <p>メッセージ: {error.statusText}</p>
      </div>
    );
  }
  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold text-gray-800">予期せぬエラー</h1>
      <p className="text-gray-500">システム管理者にお問い合わせください。</p>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
        errorElement: <Layout><ErrorPage /></Layout>
        ,
    children: [
      { path: "/", element: <Login />, action: loginAction },
      { path: "/customers", element: <CustomerList />, loader: customerListLoader },
      { path: "/customers/new", element: <CustomerNew />, action: customerNewAction },
      { path: "/customers/:email", element: <CustomerDetail />, loader: customerDetailLoader, action: customerDeleteAction },
      { path: "/customers/:email/edit", element: <CustomerEdit />, loader: customerEditLoader, action: customerEditAction },
    ]
  },
]);

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;
