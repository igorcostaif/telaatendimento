import { Heart } from 'lucide-react';
import logo from '@/assets/logo.png';

export function Header() {
  return (
    <div className="h-16 bg-[#252526] border-b border-[#333333] flex items-center px-6">
      <div className="flex items-center gap-3">
      <img 
          src={logo} 
          alt="Logo" 
          className="h-10 w-auto"
        />
       
      </div>
    </div>
  );
}
