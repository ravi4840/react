import { useContext } from "react";
import { FormContext } from "./FormContext";


function StepThree({ prev }) {
  const { formData } =
    useContext(FormContext);

  return (
    <>
      <h2>Review Details</h2>

      <p><b>Name:</b> {formData.name}</p>
      <p><b>Age:</b> {formData.age}</p>
      <p><b>Email:</b> {formData.email}</p>
      <p><b>Phone:</b> {formData.phone}</p>

      <button onClick={prev}>
        Previous
      </button>

      <button>
        Submit
      </button>
    </>
  );
}

export default StepThree;