import React from 'react'
import Our from './Our'
import { Why } from './Why'
import { Ourmission } from './Ourmission'
import KidsHero from './KidsHero'
import Curriculum from './Curriculum'
import ChildrenGrow from './ChildrenGrow'



export const Kids = () => {
  return (
    <div className="bg-[#f0eee0]">
      <KidsHero />
      <Our />
      <Curriculum/>
      <Why />
      <Ourmission />
      <ChildrenGrow />
    </div>
  );
};

export default Kids;