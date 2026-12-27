import { useState } from "react";
import './Form.css'
import FormStep1 from './FormStep1'
import FormStep2 from './FormStep2'
import FormStep3 from  './FormStep3'
import { FormProvider } from "./FormContext";



function Form() {

  const [step, setStep] = useState(1);

  const next = () =>
    setStep(step + 1);

  const prev = () =>
    setStep(step - 1);

  return (
   <FormProvider>
     <div className="form-container">

      <div className="form-card">

        {step === 1 && (
          <FormStep1 next={next} />
        )}

        {step === 2 && (
          <FormStep2
            next={next}
            prev={prev}
          />
        )}

        {step === 3 && (
          <FormStep3 prev={prev} />
        )}

      </div>

    </div>
   </FormProvider>
  );
}

export default Form;