import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const ProfileSchema = Yup.object().shape({
  gender: Yup.string().required("Select gender"),
  terms: Yup.bool().oneOf([true], "You must accept terms"),
});

function ProfileForm({ showPopup }) {
  return (
    <Formik
      initialValues={{ gender: "", terms: false }}
      validationSchema={ProfileSchema}
      onSubmit={(values, { resetForm }) => {
        showPopup("Profile Saved!");
        console.log("✅ Profile Data:", values);
        resetForm();
      }}
    >
      <Form className="active">
        <h2>Profile</h2>

        <label>
          Gender:
          <Field as="select" name="gender">
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </Field>
        </label>
        <ErrorMessage name="gender" component="div" style={{ color: "red" }} />

        {/* Checkbox with text in same line */}
        <div className="terms">
          <label htmlFor="terms">Accept Terms</label>
          <Field type="checkbox" id="terms" name="terms" />
        </div>
        <ErrorMessage name="terms" component="div" style={{ color: "red" }} />

        <button type="submit">Save</button>
      </Form>
    </Formik>
  );
}

export default ProfileForm;
