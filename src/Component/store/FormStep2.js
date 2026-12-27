import { useContext } from "react";
import { FormContext } from "./FormContext";


function StepTwo({ next, prev }) {
  const { formData, setFormData } =
    useContext(FormContext);

  return (
    <>
      <h2>Contact Details</h2>

      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) =>
          setFormData({
            ...formData,
            email: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Phone"
        value={formData.phone}
        onChange={(e) =>
          setFormData({
            ...formData,
            phone: e.target.value,
          })
        }
      />

      <div className="buttons">
        <button onClick={prev}>Previous</button>
        <button onClick={next}>Next</button>
      </div>
    </>
  );
}

export default StepTwo;