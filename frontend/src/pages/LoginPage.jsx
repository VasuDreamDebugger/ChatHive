import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../stores/AuthStore.js";
import AnimatedBorder from "../components/AnimatedBorder";
import {
  HeartIcon,
  MailIcon,
  LoaderIcon,
  LockIcon,
} from "lucide-react";
import { Link } from "react-router";

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData, navigate);
  };

  return (
    <div className="w-full flex items-center justify-center p-4 bg-transparent">
      <div className="relative w-full max-w-lg md:h-[600px] h-[580px]">
        <AnimatedBorder>
          <div className="w-full p-8 flex items-center justify-center">
            <div className="w-full max-w-md">
              {/* HEADING TEXT */}
              <div className="text-center mb-8">
                <HeartIcon className="w-14 h-14 mx-auto text-rose-500 fill-rose-200 animate-heartbeat mb-3" />
                <h2 className="text-3xl font-extrabold text-rose-900 mb-1 font-sans tracking-tight">
                  Solo Souls
                </h2>
                <p className="text-rose-500 font-medium text-sm">
                  Enter your private sanctuary
                </p>
              </div>

              {/* FORM */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* EMAIL INPUT */}
                <div>
                  <label className="auth-input-label">Email</label>
                  <div className="relative">
                    <MailIcon className="auth-input-icon" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="input"
                      placeholder="johndoe@gmail.com"
                    />
                  </div>
                </div>

                {/* PASSWORD INPUT */}
                <div>
                  <label className="auth-input-label">Password</label>
                  <div className="relative">
                    <LockIcon className="auth-input-icon" />
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      className="input"
                      placeholder="Enter your password"
                    />
                  </div>
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  className="auth-btn"
                  type="submit"
                  disabled={isLoggingIn}
                >
                  {isLoggingIn ? (
                    <LoaderIcon className="w-full h-5 animate-spin text-center" />
                  ) : (
                    "Enter Sanctuary"
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <Link to="/signup" className="auth-link">
                  Create a new sanctuary key (Sign Up)
                </Link>
              </div>
            </div>
          </div>
        </AnimatedBorder>
      </div>
    </div>
  );
}

export default LoginPage;
