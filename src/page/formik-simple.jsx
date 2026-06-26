import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function FormikYupValidation() {
  const initialValues = {
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    gender: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),

    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),

    mobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Mobile number must be exactly 10 digits")
      .required("Mobile number is required"),

    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),

    gender: Yup.string().required("Please select your gender"),
  });

  const handleSubmit = (values, { resetForm }) => {
    console.log(values);
    alert("Form Submitted Successfully!");
    resetForm();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">
        <h2 className="text-3xl font-bold text-center mb-6">
          Registration Form
        </h2>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="space-y-5">

            {/* Name */}
            <div>
              <label className="block mb-1 font-semibold">Name</label>
              <Field
                type="text"
                name="name"
                placeholder="Enter your name"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <ErrorMessage
                name="name"
                component="p"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 font-semibold">Email</label>
              <Field
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <ErrorMessage
                name="email"
                component="p"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="block mb-1 font-semibold">
                Mobile Number
              </label>
              <Field
                type="text"
                name="mobile"
                placeholder="Enter mobile number"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <ErrorMessage
                name="mobile"
                component="p"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 font-semibold">Password</label>
              <Field
                type="password"
                name="password"
                placeholder="Enter password"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <ErrorMessage
                name="password"
                component="p"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block mb-1 font-semibold">
                Confirm Password
              </label>
              <Field
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <ErrorMessage
                name="confirmPassword"
                component="p"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block mb-2 font-semibold">Gender</label>

              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <Field type="radio" name="gender" value="Male" />
                  Male
                </label>

                <label className="flex items-center gap-2">
                  <Field type="radio" name="gender" value="Female" />
                  Female
                </label>

                <label className="flex items-center gap-2">
                  <Field type="radio" name="gender" value="Other" />
                  Other
                </label>
              </div>

              <ErrorMessage
                name="gender"
                component="p"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
            >
              Submit
            </button>

          </Form>
        </Formik>
      </div>
    </div>
  );
}