import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getAuthError, signUp } from "./authApi";
import { registerSchema, type RegisterValues } from "../../schema/authSchemas";
import ApiLoader from '../Shared/ApiLoader';
import { AuthPage, SocialButtons } from "../../Layouts/AuthLayout";
import { toast } from '@heroui/react';

const benefits = [
  { icon: "seedling", title: "Fresh produce" },
  { icon: "basket-shopping", title: "Everyday essentials" },
];

export default function Register() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
  });
  const password = useWatch({ control, name: "password" });

  async function onSubmit(fields: RegisterValues) {
    setMessage("");
    try {
      await signUp(fields);
      navigate("/login", { replace: true, state: { accountCreated: true } });
      toast.success("Account created successfully! Please log in.");
    } catch (error) {
      setMessage(
        getAuthError(error, "Unable to create your account. Please try again."),
      );
      toast.danger(getAuthError(error, "Unable to create your account. Please try again."));
    }
  }

  const strength = [
    password.length >= 8,
    /\d/.test(password),
    /[^\w\s]/.test(password),
  ].filter(Boolean).length;

  return (
    <AuthPage
      variant="signup"
      title="Create your account"
      subtitle="Start shopping with Cartify"
      intro={
        <>
          <h2>
            Welcome to <span>Cartify</span>
          </h2>
          <p>
            Stock up on fresh groceries and everyday favorites in one place.
          </p>
          <ul className="auth-benefits list-unstyled">
            {benefits.map(({ icon, title }) => (
              <li key={title}>
                <i className={`fa-solid fa-${icon}`} aria-hidden="true" />
                <strong>{title}</strong>
              </li>
            ))}
          </ul>
        </>
      }
    >
      <SocialButtons
        compact
        onSelect={(provider : any) =>
          setMessage(`${provider} sign-up is unavailable.`)
        }
      />
      <form className="auth-form" noValidate onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="signup-name">Name</label>
          <input
            className="form-control"
            id="signup-name"
            {...register("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "signup-name-error" : undefined}
            autoComplete="name"
            placeholder="Your full name"
            required
          />
          {errors.name && (
            <p className="invalid-feedback d-block mb-0" id="signup-name-error">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="signup-email">Email address</label>
          <input
            className="form-control"
            id="signup-email"
            {...register("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "signup-email-error" : undefined}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
          {errors.email && (
            <p
              className="invalid-feedback d-block mb-0"
              id="signup-email-error"
            >
              {errors.email.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="signup-password">Password</label>
          <input
            className="form-control"
            id="signup-password"
            {...register("password", { deps: "rePassword" })}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password
                ? "password-help signup-password-error"
                : "password-help"
            }
            type="password"
            autoComplete="new-password"
            placeholder="Create a password"
            minLength={8}
            required
          />
          {errors.password && (
            <p
              className="invalid-feedback d-block mb-0"
              id="signup-password-error"
            >
              {errors.password.message}
            </p>
          )}
          <div className="auth-strength">
            <meter
              aria-label="Password strength"
              min={0}
              max={3}
              value={strength}
            />
            <span>{["Weak", "Weak", "Fair", "Strong"][strength]}</span>
          </div>
          <small id="password-help">
            Use at least 8 characters. Add numbers and symbols for a stronger
            password.
          </small>
        </div>
        <div>
          <label htmlFor="confirm-password">Confirm password</label>
          <input
            className="form-control"
            id="confirm-password"
            {...register("rePassword")}
            aria-invalid={Boolean(errors.rePassword)}
            aria-describedby={
              errors.rePassword ? "confirm-password-error" : undefined
            }
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            required
          />
          {errors.rePassword && (
            <p
              className="invalid-feedback d-block mb-0"
              id="confirm-password-error"
            >
              {errors.rePassword.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="signup-phone">Phone number</label>
          <input
            className="form-control"
            id="signup-phone"
            {...register("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "signup-phone-error" : undefined}
            type="tel"
            autoComplete="tel"
            placeholder="Your phone number"
            required
          />
          {errors.phone && (
            <p
              className="invalid-feedback d-block mb-0"
              id="signup-phone-error"
            >
              {errors.phone.message}
            </p>
          )}
        </div>
        <button
          className="btn auth-primary"
          type="submit"
          disabled={!isValid || isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? <ApiLoader label='Creating account' inline /> : 'Create account'}
        </button>
      </form>
      <p role="status" className="auth-status">
        {message}
      </p>
      <p className="auth-footer">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </AuthPage>
  );
}
