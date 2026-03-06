import "./index.css";
import type { ReactNode } from "react";
import { Link, Links, Meta, Outlet, Scripts, ScrollRestoration, useFetcher, redirect, useNavigation, type ActionFunctionArgs, useRouteError, isRouteErrorResponse } from "react-router";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button"; 
import { postLogout } from "@/features/auth/api/auth";
import { ApiError } from "@/components/types/api-error";

export const action = async ({ request }: ActionFunctionArgs) => {
  const cookie = request.headers.get("Cookie");
  try {
    const apiResponse = await postLogout(cookie ? { Cookie: cookie } : {});
    
    const setCookie = apiResponse.headers.get("set-cookie");
    return redirect("/", {
      headers: setCookie ? { "Set-Cookie": setCookie } : {},
    });
  } catch (err) {
    return redirect("/");
  }
};

export default function App() {
  const navigation = useNavigation();
  const isLoading = navigation.state !== "idle";

  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <AuthProvider>
          <div className="bg-gray-900 min-h-dvh">
            <Header />
            <div className="container mx-auto px-4 flex items-center justify-center min-h-[80vh]">
              <div className="bg-white shadow-md rounded-lg p-8 min-w-[400px]">

                {isLoading ? (
                  <div className="flex items-center justify-center py-20">
                    <LoaderCircle className="animate-spin" />
                    <p className="text-gray-500 font-medium">Loading...</p>
                  </div>
                ) : (
                  <Outlet />
                )}

              </div>
            </div>
          </div>
        </AuthProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function Header() {
  const { user, logout } = useAuth();
   const fetcher = useFetcher();

  const handleLogout = () => {
    logout();
    fetcher.submit(null, { method: "post", action: "/" });
  };

  return (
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
                <Button
                  onClick={handleLogout}
                  className="py-1 px-3"
                   disabled={fetcher.state !== "idle"}
                >
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/" className="text-gray-300 hover:text-white">Login</Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  let errorContent: ReactNode;

  if (error instanceof ApiError) {
    errorContent = (
      <div className="text-red-600">
        <h1 className="text-xl font-bold">APIエラーが発生しました</h1>
        <p>ステータス: {error.status}</p>
        <p>メッセージ: {error.message}</p>
      </div>
    );
  } else if (isRouteErrorResponse(error)) {
    errorContent = (
      <div className="text-red-600">
        <h1 className="text-xl font-bold">エラーが発生しました</h1>
        <p>ステータス: {error.status}</p>
        <p>メッセージ: {error.statusText}</p>
      </div>
    );
  } else {
    errorContent = (
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800">予期せぬエラー</h1>
        <p className="text-gray-500">システム管理者にお問い合わせください。</p>
      </div>
    );
  }

  return (
    <html lang="ja">
      <head>
        <title>Oh no!</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <div className="bg-gray-900 min-h-dvh">
          <div className="container mx-auto px-4 flex items-center justify-center min-h-[80vh]">
            <div className="bg-white shadow-md rounded-lg p-8 min-w-[400px]">
              {errorContent}
            </div>
          </div>
        </div>
        <Scripts />
      </body>
    </html>
  );
}
