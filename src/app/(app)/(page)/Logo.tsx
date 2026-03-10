import { Code2 } from 'lucide-react';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 group select-none ${className}`}>
      {/* Icon Wrapper */}
      <div className="relative">
        {/* Glow Effect Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
        
        {/* Main Box */}
        <div className="relative bg-slate-900 border border-white/10 p-2.5 rounded-xl overflow-hidden shadow-2xl">
          {/* Subtle Sheen Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50"></div>
          
          <div className="relative bg-gradient-to-br from-purple-500 to-blue-500 p-1.5 rounded-lg shadow-inner">
            <Code2 className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* Text Branding */}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline leading-none">
          <span className="text-xl font-black tracking-tight bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            APE
          </span>
          <span className="text-xl font-black tracking-tight bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent ml-1">
            TECH
          </span>
        </div>
        
        <span className="text-[10px] font-medium tracking-[0.25em] text-slate-500 uppercase leading-none mt-1.5">
          Innovation
        </span>
      </div>
    </div>
  );
}