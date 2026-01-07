import React from "react";
import { useForm } from "react-hook-form";

export default function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({ mode: "onChange" });

  const password = watch("password");

  const onSubmit = (data) => {
    console.log("Form data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Create Account</h2>

      {/* Email */}
      <div>
        <input
          type="email"
          placeholder="Email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          className={errors.email ? "input-error" : ""}
          {...register("email", {
            required: "Email is required",
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div>
        <input
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          className={errors.password ? "input-error" : ""}
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
      </div>

      {/* Confirm Password */}
      <div>
        <input
          type="password"
          placeholder="Confirm password"
          autoComplete="new-password"
          aria-invalid={!!errors.confirmPassword}
          className={errors.confirmPassword ? "input-error" : ""}
          {...register("confirmPassword", {
            validate: (value) => value === password || "Passwords do not match",
          })}
        />
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
      </div>

      <button type="submit" disabled={!isValid}>
        Sign up
      </button>
    </form>
  );
}
