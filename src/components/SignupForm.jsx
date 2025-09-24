import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";

const SignupSchema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Too short").required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
});

function SignupForm({ showPopup }) {
  const [strength, setStrength] = useState("");

  const getPasswordStrength = (password) => {
    if (!password) return "";
    if (password.length < 6) return "Weak";
    if (password.match(/[A-Z]/) && password.match(/[0-9]/) && password.length >= 8) return "Strong";
    return "Medium";
  };

  return (
    <Formik
      initialValues={{ username: "", email: "", password: "", confirmPassword: "" }}
      validationSchema={SignupSchema}
      onSubmit={(values, { resetForm }) => {
        showPopup("Signup Successful!");
        console.log("✅ Signup Data:", values);
        resetForm();
        setStrength("");
      }}
    >
      {({ values, handleChange }) => {
        const passwordClass = values.password.length === 0 ? "" : values.password.length >= 6 ? "valid" : "invalid";
        return (
          <Form className="active">
            <h2>Signup</h2>
            <Field name="username" placeholder="Username" />
            <ErrorMessage name="username" component="div" style={{ color: "red" }} />

            <Field name="email" type="email" placeholder="Email" />
            <ErrorMessage name="email" component="div" style={{ color: "red" }} />

            <Field
              name="password"
              type="password"
              placeholder="Password"
              className={passwordClass}
              onChange={(e) => {
                handleChange(e);
                setStrength(getPasswordStrength(e.target.value));
              }}
            />
            {strength && (
              <div
                style={{
                  color: strength === "Weak" ? "#ff4d4d" : strength === "Medium" ? "#facc15" : "#00ff00",
                  marginBottom: "0.5rem",
                  fontWeight: 600,
                }}
              >
                {strength} Password
              </div>
            )}
            <ErrorMessage name="password" component="div" style={{ color: "red" }} />

            <Field name="confirmPassword" type="password" placeholder="Confirm Password" className={passwordClass} />
            <ErrorMessage name="confirmPassword" component="div" style={{ color: "red" }} />

            <button type="submit">Signup</button>
          </Form>
        );
      }}
    </Formik>
  );
}

export default SignupForm;
