import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const RegisterSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Too short").required("Password is required"),
});

function RegisterForm({ showPopup, onRegister }) {
  return (
    <Formik
      initialValues={{ name: "", email: "", password: "" }}
      validationSchema={RegisterSchema}
      onSubmit={(values, { resetForm }) => {
        showPopup("Registration Successful!");
        console.log("✅ Register Data:", values);
        resetForm();
        onRegister();
      }}
    >
      {() => (
        <Form className="active">
          <h2>Register</h2>
          <Field name="name" placeholder="Name" />
          <ErrorMessage name="name" component="div" style={{ color: "red" }} />

          <Field name="email" type="email" placeholder="Email" />
          <ErrorMessage name="email" component="div" style={{ color: "red" }} />

          <Field name="password" type="password" placeholder="Password" />
          <ErrorMessage name="password" component="div" style={{ color: "red" }} />

          <button type="submit">Register</button>
        </Form>
      )}
    </Formik>
  );
}

export default RegisterForm;
