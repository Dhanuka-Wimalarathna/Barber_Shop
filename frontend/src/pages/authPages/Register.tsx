import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [loading, setLoading] = useState(false);

  const set =
    (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 8) e.password = "Minimum 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    setLoading(true);
    await register(form.name, form.email, form.phone, form.password);
    setLoading(false);
    navigate("/profile");
  };

  const fields: {
    key: keyof typeof form;
    label: string;
    type: string;
    placeholder: string;
  }[] = [
    {
      key: "name",
      label: "Full Name",
      type: "text",
      placeholder: "John Silva",
    },
    {
      key: "email",
      label: "Email Address",
      type: "email",
      placeholder: "john@example.com",
    },
    {
      key: "phone",
      label: "Phone Number",
      type: "tel",
      placeholder: "+94 77 123 4567",
    },
    {
      key: "password",
      label: "Password",
      type: "password",
      placeholder: "Min. 8 characters",
    },
    {
      key: "confirm",
      label: "Confirm Password",
      type: "password",
      placeholder: "Repeat password",
    },
  ];

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="font-body tracking-[0.4em] text-[#c9a84c] text-sm uppercase mb-3">
            Join Noble Cut
          </p>
          <h1 className="font-display text-5xl mb-3">Create Account</h1>
          <p className="font-body text-[#f5f0e8]/45 text-lg">
            Already have an account?{" "}
            <Link to="/login" className="text-[#c9a84c] hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Form */}
        <div className="border border-[#c9a84c]/20 bg-[#111111] p-8">
          <div className="grid gap-5">
            {fields.map((f) => (
              <div key={f.key}>
                <label className="font-body text-xs tracking-widest uppercase text-[#f5f0e8]/50 block mb-2">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={set(f.key)}
                  className={errors[f.key] ? "border-red-500/60" : ""}
                />
                {errors[f.key] && (
                  <p className="font-body text-red-400/80 text-sm mt-1">
                    {errors[f.key]}
                  </p>
                )}
              </div>
            ))}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full font-headline tracking-widest py-4 text-lg transition-all duration-300 mt-2 ${
                loading
                  ? "bg-[#c9a84c]/40 text-[#0d0d0d]/50 cursor-not-allowed"
                  : "bg-[#c9a84c] text-[#0d0d0d] hover:bg-[#f5f0e8] hover:scale-[1.02]"
              }`}
            >
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
