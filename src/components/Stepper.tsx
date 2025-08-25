import React from 'react';
import classnames from 'classnames';

interface Step {
  label: string;
  content: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepChange: (step: number) => void;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onStepChange }) => {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between mb-4">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center">
            <button
              className={classnames(
                'flex items-center justify-center w-8 h-8 rounded-full',
                {
                  'bg-blue-500 text-white': index <= currentStep,
                  'bg-gray-300 text-gray-500': index > currentStep
                }
              )}
              onClick={() => onStepChange(index)}
              aria-label={step.label}
            >
              {index + 1}
            </button>
            {index < steps.length - 1 && <div className="flex-1 h-1 bg-gray-300 mx-2"></div>}
          </div>
        ))}
      </div>
      <div>{steps[currentStep].content}</div>
    </div>
  );
};

export default Stepper;
