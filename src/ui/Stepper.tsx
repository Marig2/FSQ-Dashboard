// src/components/Stepper.tsx
import React from "react";
 
import { FaCheck } from "react-icons/fa";

type Step = {
  id: number;
  label: string;
  description: string;
};

type StepperProps = {
  steps: Step[];
  currentStep: number;
  completedSteps: number[];
};

const Stepper: React.FC<StepperProps> = ({ steps, currentStep, completedSteps }) => {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[9px] top-5 bottom-5 border-l-2 border-gray-300"></div>

      {steps.map((step, index) => {
        const isActive = step.id === currentStep;
        const isCompleted = completedSteps.includes(step.id);

        return (
          <div
            key={step.id}
            className={`relative flex items-center space-x-3 z-10 ${
              index !== steps.length - 1 ? "mb-6" : ""
            }`}
          >
            {/* Circle */}
            <div
              className={`h-6 w-6 rounded-full border-2 flex items-center justify-center bg-white ${
                isCompleted
                  ? "border-green-500 bg-green-500 text-white"
                  : isActive
                  ? "border-green-500"
                  : "border-gray-400"
              }`}
            >
              {isCompleted ? (
                <FaCheck size={14} strokeWidth={3} />
              ) : isActive ? (
                <div className="h-3 w-3 rounded-full bg-[#00A86B]"></div>
              ) : null}
            </div>

            {/* Labels */}
            <div>
              <span
                className={`font-medium ${
                  isActive ? "text-[#00A86B]" : isCompleted ? "text-[#00A86B]" : "text-gray-500"
                }`}
              >
                {step.label}
              </span>
              <p
                className={`font-semibold ${
                  isActive ? "text-gray-800" : isCompleted ? "text-gray-800" : "text-gray-500"
                }`}
              >
                {step.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;
