import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { ArrowRight, BookOpen, GraduationCap, Loader2, Users } from "lucide-react";

export default function Login() {
  const [_, setLocation] = useLocation();
  const { login, isLoggingIn } = useAuth();
  const [userType, setUserType] = useState<"student" | "faculty" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await login({ email, password, role: userType! });
      setLocation(`/${res.user.role}`);
    } catch (err: any) {
      setError(err.message || "Invalid credentials");
    }
  };

  if (!userType) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-950">
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10">
          <div className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500">Training Suite</p>
                <h1 className="text-base font-semibold text-slate-900">Training Management System</h1>
              </div>
            </div>
            <div className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 md:block">
              Professional learning operations for teams
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <section>
              <div className="max-w-2xl">
                <p className="mb-3 text-sm font-semibold text-slate-500">Welcome</p>
                <h2 className="text-4xl font-bold leading-tight text-slate-950 md:text-5xl">
                  Training Management System
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                  A clean workspace for onboarding, compliance training, skill development, and progress tracking.
                </p>
              </div>

              <div className="mt-10 grid gap-4 md:grid-cols-2">
                <button
                  onClick={() => setUserType("student")}
                  className="group rounded-[1.5rem] border border-slate-200 bg-slate-50 p-8 text-left transition hover:bg-white"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-200 text-slate-700">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-slate-950">Learner</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    View assigned training, complete modules, and track completion status in one place.
                  </p>
                  <div className="mt-6 flex items-center text-sm font-medium text-slate-900">
                    Continue as learner
                    <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                </button>

                <button
                  onClick={() => setUserType("faculty")}
                  className="group rounded-[1.5rem] border border-slate-200 bg-slate-50 p-8 text-left transition hover:bg-white"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Users className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-slate-950">Trainer</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Manage programs, monitor completion metrics, and support learner development.
                  </p>
                  <div className="mt-6 flex items-center text-sm font-medium text-slate-900">
                    Continue as trainer
                    <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                </button>

              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10 text-slate-950">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm md:p-12">
        <div className="mx-auto w-full max-w-md">
            <button
              onClick={() => setUserType(null)}
              className="mb-8 inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
            >
              {"<-"} Back to role selection
            </button>

            <div className="mb-8">
              <p className="text-sm font-semibold text-slate-500">
                {userType === "faculty" ? "Trainer Sign In" : "Learner Sign In"}
              </p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-950">
                Welcome back{userType === "faculty" ? ", Trainer" : ""}
              </h1>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Enter your credentials to access the training management system.
              </p>
            </div>

            {error && (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-4 focus:ring-slate-200"
                  placeholder="name@company.com"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-4 focus:ring-slate-200"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3.5 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoggingIn ? <Loader2 className="h-5 w-5 animate-spin" /> : "Sign In"}
                {!isLoggingIn && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-600">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-semibold text-slate-900 hover:text-slate-700">
                Create an account
              </Link>
            </p>
        </div>
      </div>
    </div>
  );
}
