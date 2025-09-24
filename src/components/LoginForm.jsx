import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

function LoginForm({ showPopup }) {
  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={LoginSchema}
      onSubmit={(values, { resetForm }) => {
        showPopup("Login Successful!");
        console.log("✅ Login Data:", values);
        resetForm();
      }}
    >
      {() => (
        <Form className="active">
          <h2>Login</h2>
          <Field name="email" type="email" placeholder="Email" />
          <ErrorMessage name="email" component="div" style={{ color: "red" }} />

          <Field name="password" type="password" placeholder="Password" />
          <ErrorMessage name="password" component="div" style={{ color: "red" }} />

          <button type="submit">Login</button>
        </Form>
      )}
    </Formik>
  );
}

export default LoginForm;
