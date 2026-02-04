"use client";

import { useEffect, useState } from "react";
import { Issue } from "@/types/issue";
import { IssueCard } from "./IssueCard";
import { IssueModal } from "./IssueModal";
import { RiDashboardLine, RiFilter3Line } from "react-icons/ri";

export default function KanbanBoard() {
   const [issues, setIssues] = useState<Issue[]>([]);
   const [loading, setLoading] = useState(true);
   const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);

   useEffect(() => {
      fetch("http://localhost:8080/api/issues")
         .then((res) => res.json())
         .then((data) => {
            setIssues(data || []);
            setLoading(false);
         })
         .catch((err) => console.error(err));
   }, []);

   const handleIssueArchived = (id: number) => {
      setIssues(prev => prev.filter(issue => issue.ID !== id));
      setSelectedIssue(null);
   };

   if (loading)
      return (
         <div className="flex flex-col items-center justify-center h-96 text-zinc-400">
            <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4" />
            <p className="text-xs uppercase tracking-widest animate-pulse">
               Sincronizando prioridades
            </p>
         </div>
      );

   const columns = [
      { id: "P1", title: "Crítico", emoji: "🔥", issues: issues.filter(i => i.PriorityLabel === "P1"), color: "from-red-500 to-rose-500" },
      { id: "P2", title: "Relevante", emoji: "🚀", issues: issues.filter(i => i.PriorityLabel === "P2"), color: "from-orange-500 to-amber-500" },
      { id: "P3", title: "Normal", emoji: "🛠️", issues: issues.filter(i => i.PriorityLabel === "P3"), color: "from-blue-500 to-cyan-500" },
      { id: "P4", title: "Backlog", emoji: "🧊", issues: issues.filter(i => !["P1", "P2", "P3"].includes(i.PriorityLabel)), color: "from-zinc-400 to-zinc-500" },
   ];

   return (
      <div className="flex flex-col gap-8">
         {/* Header */}
         <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
               <RiDashboardLine size={18} />
               <span className="text-xs font-semibold uppercase tracking-widest">
                  {issues.length} Issues
               </span>
            </div>

            <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-indigo-500 transition">
               <RiFilter3Line size={14} />
               Filtrar
            </button>
         </div>

         {/* Columns flex responsivo premium */}
         <div className="flex flex-wrap gap-6 justify-between">
            {columns.map((col) => (
               <div
                  key={col.id}
                  className="flex-1 min-w-55 max-w-[calc(25%-1.5rem)] flex flex-col"
               >
                  {/* Header da coluna */}
                  <div className="mb-4 flex items-center justify-between px-1">
                     <h2
                        className={`text-xs font-black uppercase tracking-widest flex items-center gap-2 ${col.id === "P1"
                              ? "text-red-600 dark:text-red-400 animate-pulse"
                              : col.id === "P2"
                                 ? "text-orange-500 dark:text-orange-400"
                                 : col.id === "P3"
                                    ? "text-blue-500 dark:text-cyan-400 font-semibold"
                                    : "text-zinc-400 dark:text-zinc-600"
                           }`}
                     >
                        <span>{col.emoji}</span>
                        {col.title}
                     </h2>
                     <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-200/70 dark:bg-zinc-800/70 text-zinc-500">
                        {col.issues.length}
                     </span>
                  </div>

                  {/* Cards container */}
                  <div className="flex flex-col gap-4 p-4 rounded-3xl bg-white/30 dark:bg-zinc-900/30 backdrop-blur-xl border border-zinc-200/30 dark:border-zinc-800/30 shadow-lg hover:shadow-2xl transition-all min-h-75">
                     {col.issues.map((issue) => (
                        <div
                           key={issue.ID}
                           onClick={() => setSelectedIssue(issue)}
                           className="cursor-pointer transition-transform hover:scale-[1.03]"
                        >
                           <IssueCard issue={issue} />
                        </div>
                     ))}

                     {col.issues.length === 0 && (
                        <div className="flex-1 flex items-center justify-center rounded-2xl border border-dashed border-zinc-300/40 dark:border-zinc-700/40">
                           <span className="text-[10px] font-bold uppercase text-zinc-400">
                              Nada aqui
                           </span>
                        </div>
                     )}
                  </div>
               </div>
            ))}
         </div>

         {selectedIssue && (
            <IssueModal
               issue={selectedIssue}
               onClose={() => setSelectedIssue(null)}
               onArchive={ handleIssueArchived }
            />
         )}
      </div>
   );
}
