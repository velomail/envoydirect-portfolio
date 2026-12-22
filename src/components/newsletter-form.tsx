"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get("email");

    if (typeof email !== "string" || !email.trim()) {
      return;
    }

    setSubmitted(true);
    form.reset();
  }

  return (
    <>
      <form className="signup-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="signup-email">
          Email address
        </label>
        <input
          id="signup-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          required
        />
        <button type="submit">Keep me updated</button>
      </form>
      {submitted ? (
        <p className="signup-success" role="status">
          You’re on the list.
        </p>
      ) : (
        <small className="signup-note">From Envoy Direct. Unsubscribe anytime.</small>
      )}
    </>
  );
}
