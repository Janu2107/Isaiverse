import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import api from "../services/api"

const SpotifyLogo = () => (
  <svg viewBox="0 0 167 50" xmlns="http://www.w3.org/2000/svg" style={{ width: 132, height: 40, fill: "white" }}>
    <path d="M8 0C3.6 0 0 3.6 0 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm3.7 11.5c-.2.3-.5.4-.8.2-2.2-1.3-4.9-1.6-8.1-.9-.3.1-.6-.1-.7-.4-.1-.3.1-.6.4-.7 3.5-.8 6.5-.5 9 1 .3.2.4.5.2.8zm1-2.3c-.2.3-.6.5-.9.3-2.5-1.5-6.3-2-9.2-1.1-.4.1-.7-.1-.8-.5-.1-.4.1-.7.5-.8 3.3-1 7.5-.5 10.3 1.3.3.2.4.6.1.8zm.1-2.4C9.5 5.1 5.1 5 2.1 5.9c-.4.1-.8-.1-1-.5-.1-.4.1-.8.5-1C5.5 3.5 10.3 3.6 13.8 5.4c.4.2.5.6.3 1-.1.3-.5.5-.8.4z"/>
    <path d="M27.3 12.8c-2.3-.5-2.7-.9-2.7-1.7 0-.7.7-1.2 1.8-1.2 1.1 0 2.2.4 3.3 1.2.1.1.2.1.3.1.2 0 .4-.1.5-.3l.7-1.1c.2-.3.1-.6-.1-.8-1.4-1-3-1.5-4.7-1.5-2.7 0-4.6 1.6-4.6 4 0 2.5 1.6 3.4 4.2 4 2.2.5 2.6.9 2.6 1.7 0 .8-.7 1.3-1.9 1.3-1.4 0-2.6-.5-3.8-1.5-.1-.1-.2-.1-.3-.1-.2 0-.4.1-.5.3l-.8 1.1c-.2.2-.1.6.1.8 1.5 1.2 3.3 1.9 5.2 1.9 2.9 0 4.8-1.6 4.8-4-.1-2.2-1.4-3.3-4.1-3.9z"/>
  </svg>
)

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"]

export default function Register() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    email: "", password: "", name: "",
    day: "", month: "", year: "",
    gender: ""
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const set = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }))

  const handleNext = (e) => {
    e.preventDefault()
    setError("")
    if (step === 1) {
      if (!form.email) return setError("Please enter your email.")
      setStep(2)
    } else if (step === 2) {
      if (!form.password || form.password.length < 6)
        return setError("Password must be at least 6 characters.")
      setStep(3)
    } else if (step === 3) {
      if (!form.name) return setError("Please enter your name.")
      setStep(4)
    } else {
      handleSubmit()
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await api.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        dob: `${form.year}-${form.month}-${form.day}`,
        gender: form.gender
      })
      navigate("/login")
    } catch {
      setError("Registration failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const steps = [
    { label: "Create account" },
    { label: "Create a password" },
    { label: "Tell us about yourself" },
    { label: "Terms & conditions" },
  ]

  return (
    <div className="auth-page">
      <div className="auth-logo">
        <SpotifyLogo />
      </div>

      <div className="auth-card" style={{ maxWidth: 480 }}>
        <h1 className="auth-title" style={{ fontSize: 28 }}>
          Sign up for free to start listening
        </h1>

        {/* Step progress */}
        <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 32 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
                {i > 0 && (
                  <div style={{ flex: 1, height: 2, background: i < step ? "var(--sp-green)" : "var(--sp-dark-4)" }} />
                )}
                <div style={{
                  width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
                  background: i + 1 === step ? "var(--sp-green)" : i + 1 < step ? "var(--sp-green)" : "var(--sp-dark-4)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700,
                  color: i + 1 <= step ? "#000" : "var(--sp-gray)"
                }}>
                  {i + 1 < step
                    ? <svg viewBox="0 0 12 12" width="12" height="12" fill="#000"><path d="M10.28 1.28L3.989 8.575 1.695 6.28A1 1 0 0 0 .28 7.695l3 3a1 1 0 0 0 1.414 0l7-8a1 1 0 0 0-1.414-1.414z"/></svg>
                    : i + 1
                  }
                </div>
                {i < steps.length - 1 && (
                  <div style={{ flex: 1, height: 2, background: i + 1 < step ? "var(--sp-green)" : "var(--sp-dark-4)" }} />
                )}
              </div>
              <span style={{ fontSize: 11, color: i + 1 === step ? "#fff" : "var(--sp-gray)", textAlign: "center", marginTop: 4 }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <form onSubmit={handleNext}>
          {step === 1 && (
            <div className="form-group">
              <label className="form-label">What's your email?</label>
              <input
                className="form-input"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={set("email")}
                required
                autoFocus
              />
            </div>
          )}

          {step === 2 && (
            <div className="form-group">
              <label className="form-label">Create a password</label>
              <input
                className="form-input"
                type="password"
                placeholder="Create a password"
                value={form.password}
                onChange={set("password")}
                required
                autoFocus
              />
              <p style={{ fontSize: 12, color: "var(--sp-gray)", marginTop: 8 }}>
                Use at least 8 characters.
              </p>
              {/* Password strength */}
              {form.password && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
                    {[1,2,3].map(i => (
                      <div key={i} style={{
                        flex: 1, height: 4, borderRadius: 2,
                        background: form.password.length >= i * 4
                          ? i === 1 ? "#e91429" : i === 2 ? "#ffa42b" : "var(--sp-green)"
                          : "var(--sp-dark-4)"
                      }} />
                    ))}
                  </div>
                  <p style={{ fontSize: 12, color: "var(--sp-gray)" }}>
                    {form.password.length < 4 ? "Too weak" : form.password.length < 8 ? "Fair" : "Strong"}
                  </p>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <>
              <div className="form-group">
                <label className="form-label">What's your name?</label>
                <input
                  className="form-input"
                  placeholder="Enter a profile name"
                  value={form.name}
                  onChange={set("name")}
                  required
                  autoFocus
                />
                <p style={{ fontSize: 12, color: "var(--sp-gray)", marginTop: 8 }}>
                  This appears on your profile.
                </p>
              </div>
              <div className="form-group">
                <label className="form-label">What's your date of birth?</label>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 3fr 2fr", gap: 8 }}>
                  <input className="form-input" placeholder="DD" value={form.day} onChange={set("day")} maxLength={2} />
                  <select className="form-input" value={form.month} onChange={set("month")}
                    style={{ background: "var(--sp-dark-3)", cursor: "pointer" }}>
                    <option value="">Month</option>
                    {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
                  </select>
                  <input className="form-input" placeholder="YYYY" value={form.year} onChange={set("year")} maxLength={4} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">What's your gender?</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Man", "Woman", "Non-binary", "Prefer not to say", "Other"].map(g => (
                    <label key={g} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14 }}>
                      <input
                        type="radio" name="gender" value={g}
                        checked={form.gender === g}
                        onChange={set("gender")}
                        style={{ accentColor: "var(--sp-green)" }}
                      />
                      {g}
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 4 && (
            <div style={{ fontSize: 13, color: "var(--sp-gray)", lineHeight: 1.6 }}>
              <p style={{ marginBottom: 16 }}>
                By clicking on sign-up, you agree to Isaiverse's{" "}
                <a style={{ color: "#fff", textDecoration: "underline", cursor: "pointer" }}>Terms and Conditions of Use</a>.
              </p>
              <p style={{ marginBottom: 16 }}>
                To learn more about how Isaiverse collects, uses, shares and protects your personal data, please see{" "}
                <a style={{ color: "#fff", textDecoration: "underline", cursor: "pointer" }}>Isaiverse's Privacy Policy</a>.
              </p>
              <label style={{ display: "flex", gap: 12, alignItems: "flex-start", cursor: "pointer", marginBottom: 12 }}>
                <input type="checkbox" style={{ marginTop: 2, accentColor: "var(--sp-green)" }} />
                <span>I would like to receive news and offers from Isaiverse</span>
              </label>
              <label style={{ display: "flex", gap: 12, alignItems: "flex-start", cursor: "pointer" }}>
                <input type="checkbox" style={{ marginTop: 2, accentColor: "var(--sp-green)" }} />
                <span>Share my registration data with Isaiverse's content providers for marketing purposes</span>
              </label>
            </div>
          )}

          {error && (
            <div style={{
              background: "rgba(233,20,41,0.15)", color: "#E91429",
              border: "1px solid rgba(233,20,41,0.3)",
              borderRadius: 4, padding: "12px 16px", fontSize: 14,
              marginBottom: 16, marginTop: 8
            }}>
              {error}
            </div>
          )}

          <button className="btn-green" type="submit" disabled={loading} style={{ marginTop: 16 }}>
            {step < 4 ? "Next" : loading ? "Creating account..." : "Sign up"}
          </button>

          {step > 1 && (
            <button
              type="button"
              onClick={() => { setStep(p => p - 1); setError("") }}
              className="btn-outline"
              style={{ marginTop: 8 }}
            >
              Back
            </button>
          )}
        </form>

        <div className="auth-footer">
          <span>Already have an account? </span>
          <Link to="/login" style={{ color: "#fff", textDecoration: "underline" }}>
            Log in here
          </Link>
        </div>
      </div>
    </div>
  )
}
