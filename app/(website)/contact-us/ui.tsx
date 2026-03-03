"use client";

import { useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { sendContactForm } from "./actions";

const initialState = { ok: false, msg: "" };

export default function ContactForm() {
  const [state, formAction] = useFormState(sendContactForm, initialState);
  const [captchaUrl, setCaptchaUrl] = useState("/api/captcha");

  // refresh captcha on load + after submit
  useEffect(() => {
    setCaptchaUrl(`/api/captcha?ts=${Date.now()}`);
  }, []);

  useEffect(() => {
    if (state.msg) setCaptchaUrl(`/api/captcha?ts=${Date.now()}`);
  }, [state.msg]);

  return (
    <form action={formAction} className="d-flex flex-column gap-3">
      {state.msg ? (
        <div className={`alert ${state.ok ? "alert-success" : "alert-danger"} mb-0`}>
          {state.msg}
        </div>
      ) : null}

      <div>
        <label className="form-label">Name *</label>
        <input name="name" className="form-control" required />
      </div>

      <div>
        <label className="form-label">Email Address *</label>
        <input name="email" type="email" className="form-control" required />
      </div>

      <div>
        <label className="form-label">Phone</label>
        <input name="phone" className="form-control" />
      </div>

      <div>
        <label className="form-label">Message *</label>
        <textarea name="message" className="form-control" rows={5} required />
      </div>

      <div>
        <label className="form-label">Captcha Code *</label>
        <div className="row">
          <div className="col-md-6">
            <div className="d-flex gap-3 form-control rounded align-items-center">
              <img
                src={captchaUrl}
                alt="captcha"
                width={140}
                height={44}
                style={{ border: "1px solid #fff", height:"42px", background: "#fff", borderRadius: "1em" }}
              />
              <button
                type="button"
                className="btn btn-outline-dark ms-auto"
                onClick={() => setCaptchaUrl(`/api/captcha?ts=${Date.now()}`)}
              >
                <i className="bi bi-arrow-clockwise"></i>
              </button>
            </div>
          </div>
          <div className="col-md-6">
            <input name="captcha" className="form-control" required />
          </div>
        </div>
      </div>

      <button className="btn btn-book-primary mt-2" type="submit">
        Contact Us
      </button>
    </form>
  );
}
