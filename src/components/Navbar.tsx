import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[600px]">
            <div className="relative rounded-full border border-white/10 bg-[#151515]/70 backdrop-blur-xl shadow-2xl shadow-black/50 px-2 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2 pl-4">
                    <div className="h-8 w-8 bg-white text-black rounded-full flex items-center justify-center font-bold tracking-tighter text-sm">MD</div>
                </div>
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
                    <a className="hover:text-white transition-colors" href="#work">Work</a>
                    <a className="hover:text-white transition-colors" href="#experience">Experience</a>
                    <a className="hover:text-white transition-colors" href="#about">About</a>
                </div>
                <button className="bg-[#2962FF] hover:bg-[#2962FF]/90 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all shadow-[0_0_15px_rgba(41,98,255,0.4)] hover:shadow-[0_0_25px_rgba(41,98,255,0.6)] flex items-center gap-2">
                    <span>Book a Call</span>
                    <ArrowUpRight className="h-4 w-4" />
                </button>
            </div>
        </nav>
    );
};
