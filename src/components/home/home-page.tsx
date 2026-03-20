"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Gamepad2, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

import { ProjectGrid } from "@/components/home/project-grid";
import { Button } from "@/components/ui/button";
import { listProjects } from "@/services/project.service";
import { useProjectStore } from "@/store/useProjectStore";
import type { Project } from "@/types/project.types";

const DUMMY_PROJECTS: Project[] = [
  {
    id: "demo-1",
    title: "Neon Snake",
    prompt: "Build a neon snake game with glowing trails and score tracking",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    html: `<canvas id="c" width="380" height="260"></canvas>`,
    css: `body{margin:0;background:#09090b;display:flex;align-items:center;justify-content:center;height:100vh}#c{display:block}`,
    js: `const c=document.getElementById('c'),x=c.getContext('2d');let t=0;(function draw(){x.fillStyle='rgba(9,9,11,0.25)';x.fillRect(0,0,380,260);for(let i=0;i<8;i++){const a=t*.014+i*(Math.PI*2/8),r=65+Math.sin(t*.022+i)*22,px=190+Math.cos(a)*r,py=130+Math.sin(a)*(r*.6),h=160+i*22;x.beginPath();x.arc(px,py,4+Math.sin(t*.04+i)*1.5,0,Math.PI*2);x.fillStyle='hsl('+h+',100%,62%)';x.shadowBlur=14;x.shadowColor='hsl('+h+',100%,55%)';x.fill()}x.shadowBlur=0;t++;requestAnimationFrame(draw)})();`,
  },
  {
    id: "demo-2",
    title: "Asteroid Dash",
    prompt: "Create an asteroid dodging game with particle effects and a glowing spaceship",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    html: `<canvas id="c" width="380" height="260"></canvas>`,
    css: `body{margin:0;background:#08090c;display:flex;align-items:center;justify-content:center;height:100vh}`,
    js: `const c=document.getElementById('c'),x=c.getContext('2d');let t=0,st=Array.from({length:70},()=>({x:Math.random()*380,y:Math.random()*260,s:Math.random()*1.4+.4,v:Math.random()*1.8+.4}));(function draw(){x.fillStyle='rgba(8,9,12,0.28)';x.fillRect(0,0,380,260);st.forEach(s=>{s.x-=s.v;if(s.x<0){s.x=380;s.y=Math.random()*260}x.beginPath();x.arc(s.x,s.y,s.s,0,Math.PI*2);x.fillStyle='rgba(255,255,255,.85)';x.fill()});const sx=190+Math.sin(t*.025)*90,sy=130;x.beginPath();x.moveTo(sx+14,sy);x.lineTo(sx-9,sy-8);x.lineTo(sx-9,sy+8);x.closePath();x.fillStyle='#818cf8';x.shadowBlur=18;x.shadowColor='#818cf8';x.fill();x.shadowBlur=0;t++;requestAnimationFrame(draw)})();`,
  },
  {
    id: "demo-3",
    title: "Pixel Breaker",
    prompt: "Make a brick breaker game with colorful pixel art blocks and a bouncing ball",
    createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
    html: `<canvas id="c" width="380" height="260"></canvas>`,
    css: `body{margin:0;background:#09090b;display:flex;align-items:center;justify-content:center;height:100vh}`,
    js: `const c=document.getElementById('c'),x=c.getContext('2d');let t=0;const cl=['#f43f5e','#fb923c','#facc15','#4ade80','#38bdf8','#818cf8','#e879f9'];(function draw(){x.fillStyle='rgba(9,9,11,.12)';x.fillRect(0,0,380,260);for(let r=0;r<4;r++){for(let k=0;k<7;k++){const bx=k*52+10,by=r*30+18,p=Math.sin(t*.04+(r+k)*.5)*.25+.75;x.fillStyle=cl[(r*7+k)%7];x.globalAlpha=p;x.fillRect(bx,by,46,22);x.globalAlpha=1}}const bx=190+Math.sin(t*.035)*95;x.beginPath();x.arc(bx,240,7,0,Math.PI*2);x.fillStyle='#fff';x.shadowBlur=12;x.shadowColor='#fff';x.fill();x.shadowBlur=0;t++;requestAnimationFrame(draw)})();`,
  },
];

export function HomePage() {
  const hydrateProjects = useProjectStore((state) => state.hydrateProjects);

  const { data: realProjects = [] } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => listProjects(),
  });

  useEffect(() => {
    hydrateProjects(realProjects);
  }, [hydrateProjects, realProjects]);

  const displayProjects = realProjects.length > 0 ? realProjects : DUMMY_PROJECTS;

  return (
    <section className="space-y-16 pb-16">
      <div className="relative py-12">
        <div className="pointer-events-none absolute inset-x-0 -top-20 mx-auto h-72 w-full max-w-2xl rounded-full bg-violet-600/10 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage: "linear-gradient(to bottom, transparent, black 18%, black 78%, transparent)",
          }}
        />
        <div className="relative space-y-6 text-center">
          <h1 className="mx-auto max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Build browser games
            <br />
            <span className="bg-linear-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              from plain English
            </span>
          </h1>
          <p className="mx-auto max-w-lg text-sm text-zinc-400 sm:text-base">
            Describe your idea and watch AI write a playable HTML5 game in real-time. Inspect the
            code, iterate, and save instantly.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/create">
              <Button size="lg" className="gap-2">
                <Plus className="h-4 w-4" />
                Start Building
              </Button>
            </Link>
            <a href="#demos">
              <Button variant="secondary" size="lg" className="gap-2">
                See Demos
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>

      <div id="demos" className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-base font-semibold text-zinc-100">
              <Gamepad2 className="h-4 w-4 text-violet-500" />
              {realProjects.length > 0 ? "Your Games" : "Example Games"}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500">
              {realProjects.length > 0
                ? `${realProjects.length} saved project${realProjects.length !== 1 ? "s" : ""}`
                : "Click a card to open the full editor"}
            </p>
          </div>
          <Link href="/create">
            <Button size="sm" variant="secondary" className="gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              New Game
            </Button>
          </Link>
        </div>
        <ProjectGrid projects={displayProjects} />
      </div>
    </section>
  );
}
