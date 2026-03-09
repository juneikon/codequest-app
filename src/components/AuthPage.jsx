import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/apiClient";

const initialForm = {
  name: "",
  age: "",
  email: "",
  password: "",
  profileImageUrl: "",
};

export function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (mode === "register") {
        const payload = {
          name: form.name,
          age: form.age ? Number(form.age) : null,
          email: form.email,
          password: form.password,
          profileImageUrl: form.profileImageUrl || null,
        };
        const res = await apiClient.post("/auth/register", payload);
        window.localStorage.setItem("cq_auth_token", res.token);
        onAuthenticated(res.user, res.token);
      } else {
        const res = await apiClient.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
        window.localStorage.setItem("cq_auth_token", res.token);
        onAuthenticated(res.user, res.token);
      }
    } catch (err) {
      setError(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-amber-900">
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-400/40 rounded-full blur-3xl" />
      </motion.div>

      <motion.div
        className="relative z-10 w-full max-w-xl px-4"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="bg-slate-900/70 border-amber-400/40 shadow-[0_0_30px_rgba(251,191,36,0.45)]">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-amber-200 via-rose-200 to-sky-200 bg-clip-text text-transparent">
              CodeQuest Arena
            </CardTitle>
            <p className="mt-2 text-sm text-slate-200/80">
              Forge your player card and enter the multiplayer CS battleground.
            </p>
          </CardHeader>
          <CardContent className="pt-4">
            <Tabs
              value={mode}
              onValueChange={setMode}
              className="w-full"
            >
              <TabsList className="grid grid-cols-2 mb-6 bg-slate-800/70">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="register">Create Player</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-slate-100" htmlFor="email">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@dimension.dev"
                      value={form.email}
                      onChange={handleChange}
                      className="bg-slate-900/70 border-slate-700/80 text-slate-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-slate-100" htmlFor="password">
                      Password
                    </label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      required
                      placeholder="••••••••"
                      value={form.password}
                      onChange={handleChange}
                      className="bg-slate-900/70 border-slate-700/80 text-slate-50"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-400 bg-red-950/40 border border-red-500/40 rounded-md px-3 py-2">
                      {error}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 mt-2 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-semibold shadow-[0_0_20px_rgba(251,191,36,0.7)]"
                  >
                    {loading ? "Entering arena..." : "Enter Arena"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm text-slate-100" htmlFor="name">
                        Player Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        required
                        placeholder="Shadow Coder"
                        value={form.name}
                        onChange={handleChange}
                        className="bg-slate-900/70 border-slate-700/80 text-slate-50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-slate-100" htmlFor="age">
                        Age
                      </label>
                      <Input
                        id="age"
                        name="age"
                        type="number"
                        placeholder="16"
                        value={form.age}
                        onChange={handleChange}
                        className="bg-slate-900/70 border-slate-700/80 text-slate-50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-slate-100" htmlFor="email-register">
                      Email
                    </label>
                    <Input
                      id="email-register"
                      name="email"
                      type="email"
                      required
                      placeholder="you@dimension.dev"
                      value={form.email}
                      onChange={handleChange}
                      className="bg-slate-900/70 border-slate-700/80 text-slate-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-slate-100" htmlFor="password-register">
                      Password
                    </label>
                    <Input
                      id="password-register"
                      name="password"
                      type="password"
                      required
                      placeholder="Create a strong passphrase"
                      value={form.password}
                      onChange={handleChange}
                      className="bg-slate-900/70 border-slate-700/80 text-slate-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-slate-100" htmlFor="profileImageUrl">
                      Profile Image URL (optional)
                    </label>
                    <Input
                      id="profileImageUrl"
                      name="profileImageUrl"
                      type="url"
                      placeholder="https://..."
                      value={form.profileImageUrl}
                      onChange={handleChange}
                      className="bg-slate-900/70 border-slate-700/80 text-slate-50"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-400 bg-red-950/40 border border-red-500/40 rounded-md px-3 py-2">
                      {error}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 mt-2 bg-gradient-to-r from-sky-500 via-indigo-500 to-amber-500 hover:from-sky-400 hover:to-amber-400 text-slate-950 font-semibold shadow-[0_0_22px_rgba(56,189,248,0.7)]"
                  >
                    {loading ? "Forging player card..." : "Forge Player ID"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

export default AuthPage;

