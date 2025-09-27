import { useState } from "react";
import AccommodationForm from "./Accomodation/AccommodationForm";
import DefaultForm from "./DefaultForm/DefaultForm";
import FormCategories from "./FormCategories/FormCategories";
import AccomodationGrade from "./AccomodationGrade/AccomodationGrade";
import AccommodationRevenueForm from "./AccomodationRevenue/AccommodationRevenueForm";
import AccommodationTypeForm from "./AccommodationType/AccommodationTypeForm";
import AdvertisingDataForm from "./Advertising Data/AdvertisingDataForm";
import AgeGroupForm from "./AgeGroup/AgeGroupForm";
import AnimationAssetForm from "./AnimationAsset/AnimationAssetForm";
import AnimationCompanies from "./AnimationCompanies/AnimationCompanies";
import AnimationsProfessionalsForm from "./AnimationsProfessionals/AnimationsProfessionalsForm";
import ArchitectureAssetsForm from "./ArchitectureAsset/ArchitectureAssetsForm";



const Forms = () => {
    const [selectedCategory, setSelectedCategory] = useState('Accommodation');
    const renderForm = () => {
    switch (selectedCategory) {
      case 'Accommodation':
            return <AccommodationForm />;
       case 'Accommodation Grade':
            return <AccomodationGrade />;
        
        case 'Accommodation Revenue':
            return <AccommodationRevenueForm />;
        
       case 'Accommodation Type':
            return <AccommodationTypeForm />;
        
        case 'Advertising Data':
            return <AdvertisingDataForm />;
        case 'Age Group':
            return <AgeGroupForm />;
        case 'Animations Assets':
            return <AnimationAssetForm />;
        case 'Animations Companies':
            return <AnimationCompanies />;
        case 'Animations Professionals':
            return <AnimationsProfessionalsForm />;
        
         case 'Architecture Assets':
        return <ArchitectureAssetsForm/>;
     
      default:
        return <DefaultForm categoryName={selectedCategory} />;
    }
    };

  
   
  return (
     
      
    <div className=" min-h-screen bg-[#F9FAFB]">
      {/* Submit Data Header - spans across both sections */}
      <div className=" px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Submit Data</h1>
        <p className="text-gray-600">Fill out the form and submit your data</p>
      </div>
      
      {/* Main content area with Form Categories and Form */}
      <div className="flex h-full">
        <FormCategories
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />
        {renderForm()}
      </div>
    </div>
  )
}

export default Forms