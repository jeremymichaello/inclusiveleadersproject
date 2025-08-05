/* ==========================================================================
   UNIT NAVIGATION SECTION - Navigation cards for units (moved from banner)
   ========================================================================== */

import { Link } from 'wouter';
import { Compass, Sun, Users, Star } from 'lucide-react';

export default function UnitNavigationSection() {
  const units = [
    {
      id: 'north',
      name: 'NORTH',
      description: 'Sense',
      definition: 'Discover your foundational identity and build authentic team connections through shared values and storytelling.',
      icon: Compass,
      textColor: 'text-orange-400',
      bgGradient: 'from-orange-500/30 to-orange-600/30',
      borderColor: 'border-orange-400/50'
    },
    {
      id: 'east',
      name: 'EAST', 
      description: 'Track',
      definition: 'Master systematic tracking and process optimization to enhance organizational effectiveness and flow.',
      icon: Sun,
      textColor: 'text-green-400',
      bgGradient: 'from-green-500/30 to-green-600/30',
      borderColor: 'border-green-400/50'
    },
    {
      id: 'south',
      name: 'SOUTH',
      description: 'Align', 
      definition: 'Align resources and stakeholders to create sustainable organizational change and lasting impact.',
      icon: Users,
      textColor: 'text-orange-400',
      bgGradient: 'from-orange-500/30 to-red-600/30',
      borderColor: 'border-orange-400/50'
    },
    {
      id: 'west',
      name: 'WEST',
      description: 'Repair, Restore, Rejoice',
      definition: 'Integrate learnings, restore balance, and celebrate achievements while seeding future growth.',
      icon: Star,
      textColor: 'text-purple-400',
      bgGradient: 'from-purple-500/30 to-purple-600/30', 
      borderColor: 'border-purple-400/50'
    }
  ];

  return (
    <div className="w-full">
      
    </div>
  );
}