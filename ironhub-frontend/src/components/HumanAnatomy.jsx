import { useState } from 'react'
import anatomyFront from '../assets/anatomy_front.png'
import anatomyBack from '../assets/anatomy_back.png'

const FRONT_MUSCLES = [
  { id: 'Shoulders', name: 'Deltoid', points: '25,35 15,45 15,60 25,65 32,50', side: 'left' },
  { id: 'Shoulders', name: 'Deltoid', points: '75,35 85,45 85,60 75,65 68,50', side: 'right' },
  { id: 'Chest', name: 'Pectoralis Major', points: '35,38 65,38 65,55 50,60 35,55', labelPos: { top: '30%', left: '-10%' } },
  { id: 'Abs', name: 'Rectus Abdominis', points: '42,62 58,62 55,95 45,95', labelPos: { top: '50%', left: '-15%' } },
  { id: 'Arms', name: 'Biceps Brachii', points: '15,65 10,85 20,85 25,65', side: 'left', labelPos: { top: '45%', left: '-20%' } },
  { id: 'Arms', name: 'Biceps Brachii', points: '85,65 90,85 80,85 75,65', side: 'right' },
  { id: 'Legs', name: 'Quadriceps', points: '40,100 25,140 35,145 45,130', side: 'left' },
  { id: 'Legs', name: 'Quadriceps', points: '60,100 75,140 65,145 55,130', side: 'right', labelPos: { top: '65%', left: '80%' } },
]

const BACK_MUSCLES = [
  { id: 'Shoulders', name: 'Deltoid', points: '25,35 15,45 15,60 25,65 32,50', side: 'left' },
  { id: 'Shoulders', name: 'Deltoid', points: '75,35 85,45 85,60 75,65 68,50', side: 'right' },
  { id: 'Back', name: 'Latissimus Dorsi', points: '35,45 65,45 55,85 45,85', labelPos: { top: '40%', left: '-10%' } },
  { id: 'Arms', name: 'Triceps', points: '15,65 10,85 20,85 25,65', side: 'left' },
  { id: 'Arms', name: 'Triceps', points: '85,65 90,85 80,85 75,65', side: 'right' },
  { id: 'Glutes', name: 'Gluteus Maximus', points: '35,95 65,95 65,115 35,115' },
  { id: 'Legs', name: 'Hamstrings', points: '35,115 25,150 35,150 42,125', side: 'left' },
  { id: 'Legs', name: 'Hamstrings', points: '65,115 75,150 65,150 58,125', side: 'right' },
  { id: 'Calves', name: 'Gastrocnemius', points: '25,155 20,180 30,180 35,155', side: 'left' },
  { id: 'Calves', name: 'Gastrocnemius', points: '75,155 80,180 70,180 65,155', side: 'right' },
]

export const MUSCLE_GROUPS = ['Chest', 'Back', 'Legs', 'Arms', 'Shoulders', 'Abs', 'Glutes', 'Calves']

export default function HumanAnatomy({ selected, onSelect }) {
  const [view, setView] = useState('front')

  const currentMuscles = view === 'front' ? FRONT_MUSCLES : BACK_MUSCLES
  const imageSrc = view === 'front' ? anatomyFront : anatomyBack

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      {/* Header / View Toggle */}
      <div className="flex items-center justify-between w-full mb-6">
        <p className="text-xs font-semibold text-slate-500">
          Hover over a muscle to highlight. Click for details.
        </p>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setView('front')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors ${view === 'front' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Front View
          </button>
          <button
            onClick={() => setView('back')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors ${view === 'back' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Back View
          </button>
        </div>
      </div>

      {/* Anatomy Container */}
      <div className="relative w-full aspect-[1/2] max-h-[600px] select-none group">
        
        {/* Background Anatomical Image */}
        <div 
          className="absolute inset-0 bg-contain bg-center bg-no-repeat pointer-events-none"
          style={{ backgroundImage: `url(${imageSrc})` }}
        />

        {/* Interactive SVG Overlay */}
        <svg 
          viewBox="0 0 100 200" 
          className="absolute inset-0 w-full h-full drop-shadow-md z-10"
          preserveAspectRatio="none"
        >
          {currentMuscles.map((muscle, idx) => {
            const isSelected = selected === muscle.id
            // When a specific muscle is selected, dim the others
            const isDimmed = selected !== 'all' && !isSelected

            return (
              <polygon
                key={`${muscle.id}-${muscle.side || 'center'}-${idx}`}
                points={muscle.points}
                onClick={() => onSelect(muscle.id)}
                className={`
                  cursor-pointer transition-all duration-300
                  hover:fill-[#52c41a] hover:fill-opacity-60 stroke-[#52c41a] stroke-[0.5] hover:stroke-2
                  ${isSelected ? 'fill-[#52c41a] fill-opacity-80 stroke-2' : 'fill-transparent stroke-transparent'}
                  ${isDimmed ? 'opacity-30' : 'opacity-100'}
                `}
              />
            )
          })}
        </svg>

        {/* Labels & Lines (Matching the uploaded image aesthetic) */}
        {currentMuscles.filter(m => m.labelPos).map((muscle, idx) => {
            const isSelected = selected === muscle.id
            return (
              <div 
                key={`label-${idx}`}
                className={`absolute transition-all duration-300 ${isSelected ? 'opacity-100 font-bold text-emerald-700 scale-105' : 'opacity-60 text-slate-600 hover:opacity-100'}`}
                style={{
                  top: muscle.labelPos.top,
                  left: muscle.labelPos.left,
                  cursor: 'pointer'
                }}
                onClick={() => onSelect(muscle.id)}
              >
                <div className="flex items-center gap-2">
                  {/* For left-side labels, text then line. For right-side, line then text. */}
                  {parseInt(muscle.labelPos.left) < 50 ? (
                    <>
                      <span className="text-[10px] sm:text-xs whitespace-nowrap bg-white/80 px-1 rounded backdrop-blur-sm">{muscle.name}</span>
                      <div className="w-8 sm:w-16 h-px bg-slate-400"></div>
                    </>
                  ) : (
                    <>
                      <div className="w-8 sm:w-16 h-px bg-slate-400"></div>
                      <span className="text-[10px] sm:text-xs whitespace-nowrap bg-white/80 px-1 rounded backdrop-blur-sm">{muscle.name}</span>
                    </>
                  )}
                </div>
              </div>
            )
        })}

      </div>
    </div>
  )
}
