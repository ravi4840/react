import { useContext } from "react";
import { FormContext } from "./FormContext";


function StepOne({ next }) {
  const { formData, setFormData } =
    useContext(FormContext);

  return (
    <>
      <h2>Personal Details</h2>

      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={(e) =>
          setFormData({
            ...formData,
            name: e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Age"
        value={formData.age}
        onChange={(e) =>
          setFormData({
            ...formData,
            age: e.target.value,
          })
        }
      />

      <button onClick={next}>Next</button>
    </>
  );
}

export default StepOne;