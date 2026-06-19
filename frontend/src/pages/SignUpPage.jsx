import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../stores/AuthStore.js";
import AnimatedBorder from "../components/AnimatedBorder";

import {
  HeartIcon,
  LockIcon,
  MailIcon,
  UserIcon,
  LoaderIcon,
} from "lucide-react";

import { Link } from "react-router";

const initialState = {
  fullName: "",
  username: "",
  email: "",
  password: "",
};

function SignUpPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialState);

  const { signUp, isSigningUp } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    signUp(formData, navigate);
  };

  return (
    <div className="w-full flex items-center justify-center p-4 bg-transparent">
      <div className="relative w-full max-w-lg md:h-[680px] h-[660px]">
        <AnimatedBorder>
          <div className="w-full p-8 flex items-center justify-center">
            <div className="w-full max-w-md">
              {/* HEADING TEXT */}
              <div className="text-center mb-6">
                <HeartIcon className="w-14 h-14 mx-auto text-rose-500 fill-rose-200 animate-heartbeat mb-3" />
                <h2 className="text-3xl font-extrabold text-rose-900 mb-1 font-sans tracking-tight">
                  Solo Souls
                </h2>
                <p className="text-rose-500 font-medium text-sm">
                  Create a new sanctuary key (Sign Up)
                </p>
              </div>

              {/* FORM */}
              <form className="space-y-4" onSubmit={handleSubmit}>
                {/* FULL NAME */}
                <div>
                  <label className="auth-input-label">Full Name</label>
                  <div className="relative">
                    <UserIcon className="auth-input-icon" />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      name="fullName"
                      className="input"
                      placeholder="Enter Name"
                    />
                  </div>
                </div>

                {/* USERNAME INPUT */}
                <div>
                  <label className="auth-input-label">Username</label>
                  <div className="relative">
                    <UserIcon className="auth-input-icon" />
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) =>
                        setFormData({ ...formData, username: e.target.value })
                      }
                      name="username"
                      className="input"
                      placeholder="Choose a username"
                    />
                  </div>
                </div>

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
                      name="email"
                      className="input"
                      placeholder="Enter Email"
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
                      name="password"
                      placeholder="Enter your password"
                    />
                  </div>
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  className="auth-btn mt-2"
                  type="submit"
                  disabled={isSigningUp}
                >
                  {isSigningUp ? (
                    <LoaderIcon className="w-full h-5 animate-spin text-center" />
                  ) : (
                    "Create Key"
                  )}
                </button>
              </form>

              <div className="mt-5 text-center">
                <Link to="/login" className="auth-link">
                  Already have a key? Login
                </Link>
              </div>
            </div>
          </div>
        </AnimatedBorder>
      </div>
    </div>
  );
}

export default SignUpPage;
