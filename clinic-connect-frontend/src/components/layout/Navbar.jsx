import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { Stethoscope, User, LogOut, Calendar } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        {/* === Tablet & Desktop: All 4 in one row === */}
        <div className="hidden sm:flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Stethoscope className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold text-foreground">
              MediBook
            </span>
          </Link>

          {user && (
            <div className="flex items-center gap-4">
              <Link to="/doctors">
                <Button variant="ghost" className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>Find Doctors</span>
                </Button>
              </Link>

              <Link to="/appointments">
                <Button variant="ghost" className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>My Appointments</span>
                </Button>
              </Link>

              <div className="flex items-center space-x-2 text-sm">
                <span className="text-muted-foreground">
                  Hello, {user.name}
                </span>
                <Button variant="ghost" size="icon" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {!user && (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link to="/register">
                <Button>Sign Up</Button>
              </Link>
            </div>
          )}
        </div>

        {/* === Mobile Version (below sm) === */}
        <div className="sm:hidden space-y-2">
          {/* Row 1: Logo + Logout */}
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Stethoscope className="h-6 w-6 text-primary" />
              <span className="text-base font-semibold text-foreground">
                MediBook
              </span>
            </Link>

            {user && (
              <div className="flex items-center space-x-2 text-sm">
                <Button variant="ghost" size="icon" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          {/* Row 2: Menu buttons */}
          {user && (
            <div className="flex flex-wrap justify-center gap-2 text-sm">
              <Link to="/doctors">
                <Button
                  variant="ghost"
                  className="flex items-center space-x-1 px-2 h-8 text-xs"
                >
                  <User className="h-4 w-4" />
                  <span>Find Doctors</span>
                </Button>
              </Link>

              <Link to="/appointments">
                <Button
                  variant="ghost"
                  className="flex items-center space-x-1 px-2 h-8 text-xs"
                >
                  <Calendar className="h-4 w-4" />
                  <span>My Appointments</span>
                </Button>
              </Link>
            </div>
          )}

          {!user && (
            <div className="flex justify-end gap-2 text-sm">
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
