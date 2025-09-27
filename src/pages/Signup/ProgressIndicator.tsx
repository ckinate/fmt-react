

// Progress Indicator Component
interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const ProgressIndicator = ({ currentStep, totalSteps }: ProgressIndicatorProps) => {
  return (
   <div className="flex items-center justify-center gap-2 mb-8">
      {Array.from({ length: totalSteps }, (_, i) => (
        <div
          key={i}
          className={`w-16 h-1 rounded-full lg:w-[130px] ${
            i < currentStep ? 'bg-[#00ab3a]' : 'bg-[#e4e7ec]'
          }`}
        ></div>
      ))}
    </div>
  )
}

export default ProgressIndicator



//   <div className="flex items-center justify-center gap-2 mb-8">
//     {Array.from({ length: totalSteps }, (_, i) => (
//       <div key={i} className="flex items-center">
//         <div
//           className={`w-3 h-3 rounded-full ${
//             i + 1 === currentStep
//               ? 'bg-green-600'
//               : i + 1 < currentStep
//               ? 'bg-green-600'
//               : 'bg-gray-300'
//           }`}
//         />
//         {i < totalSteps - 1 && (
//           <div
//             className={`w-16 h-0.5 mx-2 ${
//               i + 1 < currentStep ? 'bg-green-600' : 'bg-gray-300'
//             }`}
//           />
//         )}
//       </div>
//     ))}
//   </div>