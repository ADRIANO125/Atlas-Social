import React from "react";
import { Routes, Route } from "react-router-dom";
import NavList from "./components/NavList";
import CardPost from "./components/CardPost";
import Toast from "./components/Toast";
import AddNewPost from "./components/AddNewPost";
import CommentsPage from "./components/CommentsPage";
import Profile from "./Pages/Profile";

function App() {
  return (
    <div className="min-h-screen w-full bg-gray-50">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <NavList />
      </header>

      {/* Main Content Area */}
      <main className="w-full">
        <Routes>
          <Route
            path="/"
            element={
              <div className="container-lg section-padding-sm">
                <div className="space-y-8">
                  <CardPost />
                  <AddNewPost />
                </div>
              </div>
            }
          />
          <Route
            path="/comments/:postId"
            element={
              <div className="container-lg section-padding-sm">
                <CommentsPage />
              </div>
            }
          />
          <Route
            path="/profile"
            element={
              <div className="container-lg section-padding-sm">
                <Profile />
              </div>
            }
          />
          <Route
            path="/profile/:userId"
            element={
              <div className="container-lg section-padding-sm">
                <Profile />
              </div>
            }
          />
          <Route
            path="*"
            element={
              <div className="container-lg section-padding">
                <div className="min-h-[60vh] flex items-center justify-center">
                  <div className="text-center space-y-6">
                    <div className="text-8xl text-gray-300 font-bold">404</div>
                    <div className="space-y-2">
                      <h1 className="heading-lg text-gray-900">
                        Page Not Found
                      </h1>
                      <p className="text-body text-gray-600">
                        The page you're looking for doesn't exist.
                      </p>
                    </div>
                    <button
                      onClick={() => window.history.back()}
                      className="btn-primary"
                    >
                      Go Back
                    </button>
                  </div>
                </div>
              </div>
            }
          />
        </Routes>
      </main>

      {/* Toast Notifications */}
      <Toast />
    </div>
  );
}

export default App;
