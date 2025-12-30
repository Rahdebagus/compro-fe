import {
  SiBlender,
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiAdobeindesign,
  SiAdobeaftereffects,
  SiAdobepremierepro,
  SiAdobelightroom,
  SiAdobexd,
  SiFigma,
  SiSketchup,
  SiAutodesk,
  SiUnity,
  SiUnrealengine,
  SiCanva,
  SiGimp,
  SiInkscape,
  SiAffinity
} from 'react-icons/si'
import { TbBrandCinema4D, Tb3DCubeSphere } from 'react-icons/tb'
import { GiPaintBrush, GiCube } from 'react-icons/gi'


type stacksProps = {
  [key: string]: JSX.Element
}

const iconSize = '100%'

export const STACKS: stacksProps = {
  // 3D Software
  Blender: <SiBlender size={iconSize} className="text-orange-500" />,
  'Cinema 4D': <TbBrandCinema4D size={iconSize} className="text-blue-500" />,
  'Maya': <GiCube size={iconSize} className="text-teal-500" />,
  '3ds Max': <SiAutodesk size={iconSize} className="text-blue-600" />,
  'SketchUp': <SiSketchup size={iconSize} className="text-red-500" />,
  'ZBrush': <Tb3DCubeSphere size={iconSize} className="text-orange-600" />,

  // Adobe Creative Suite
  'Photoshop': <SiAdobephotoshop size={iconSize} className="text-blue-600" />,
  'Illustrator': <SiAdobeillustrator size={iconSize} className="text-orange-600" />,
  'After Effects': <SiAdobeaftereffects size={iconSize} className="text-purple-600" />,
  'Premiere Pro': <SiAdobepremierepro size={iconSize} className="text-purple-700" />,
  'InDesign': <SiAdobeindesign size={iconSize} className="text-pink-600" />,
  'Lightroom': <SiAdobelightroom size={iconSize} className="text-blue-500" />,
  'Adobe XD': <SiAdobexd size={iconSize} className="text-pink-500" />,

  // Game Engines & Real-time 3D
  'Unity': <SiUnity size={iconSize} className="text-gray-800 dark:text-white" />,
  'Unreal Engine': <SiUnrealengine size={iconSize} className="text-gray-900 dark:text-white" />,

  // Texturing & Materials
  'Substance Painter': <GiPaintBrush size={iconSize} className="text-red-600" />,
  'Substance Designer': <GiPaintBrush size={iconSize} className="text-orange-500" />,

  // UI/UX & Design Tools
  'Figma': <SiFigma size={iconSize} className="text-purple-500" />,
  'Canva': <SiCanva size={iconSize} className="text-cyan-400" />,

  // Open Source Alternatives
  'GIMP': <SiGimp size={iconSize} className="text-gray-700" />,
  'Inkscape': <SiInkscape size={iconSize} className="text-gray-800" />,

  // Other Professional Tools
  'Affinity Designer': <SiAffinity size={iconSize} className="text-blue-500" />,
  'Affinity Photo': <SiAffinity size={iconSize} className="text-purple-500" />,
  'AutoCAD': <SiAutodesk size={iconSize} className="text-red-600" />,
  '3D Printing': <Tb3DCubeSphere size={iconSize} className="text-green-600" />
}
