"use client";

import { useState } from "react";
import { Issue } from "@/types/issue";
import { IoCheckmarkDoneSharp, IoClose, IoOpenOutline } from "react-icons/io5";
import { RiRobotLine } from "react-icons/ri";
import { SiGitlab } from "react-icons/si";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface IssueModalProps {
   issue: Issue | null;
   onClose: () => void;
   onArchive: (id: number) => void;
}

export const IssueModal = ({ issue, onClose, onArchive }: IssueModalProps) => {
   const [isArchiving, setIsArchiving] = useState(false);
   
   if (!issue) return null;

   const handleArchiveClick = async () => {
      setIsArchiving(true);
      try {
         const res = await fetch(`http://localhost:8080/api/issues/${issue.ID}/archive`, {
            method: 'PATCH',
         });

         if (res.ok) {
            onArchive(issue.ID);
         }
      } catch (err) {
         console.error("Erro ao arquivar:", err);
      } finally {
         setIsArchiving(false);
      }
   };
   
   return (
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 transition-all">
         <div
            className="absolute inset-0 bg-zinc-950/70 backdrop-blur-lg transition-opacity"
            onClick={onClose}
         ></div>

         <div className="relative w-full max-w-3xl bg-white/30 dark:bg-zinc-900/30 backdrop-blur-xl sm:rounded-2xl shadow-2xl flex flex-col max-h-[95vh] sm:max-h-[85vh] overflow-hidden border border-zinc-200/30 dark:border-zinc-800/30 transition-transform duration-300">

            <div className="sticky top-0 z-10 flex items-start justify-between p-5 sm:p-6 border-b border-zinc-100/30 dark:border-zinc-800/30 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md transition-colors">
               <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                     <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-zinc-100/50 dark:bg-zinc-800/50 text-zinc-500">
                        #{issue.IID}
                     </span>
                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${issue.PriorityLabel === 'P1' ? 'bg-red-500 text-white' :
                           issue.PriorityLabel === 'P2' ? 'bg-orange-500 text-white' :
                              'bg-blue-500 text-white'
                        }`}>
                        {issue.PriorityLabel}
                     </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white leading-tight">
                     {issue.Title}
                  </h2>
               </div>

               <button
                  onClick={onClose}
                  className="ml-4 p-2 rounded-xl hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 text-zinc-500 transition-all"
               >
                  <IoClose size={24} />
               </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-8 custom-scrollbar">
               <section className="transition-all hover:shadow-lg p-4 rounded-xl bg-indigo-50/40 dark:bg-indigo-500/10 border border-indigo-100/40 dark:border-indigo-500/20 backdrop-blur-sm">
                  <div className="flex items-center gap-2 mb-3 text-indigo-600 dark:text-indigo-400">
                     <RiRobotLine size={20} />
                     <h3 className="text-xs font-black uppercase tracking-widest">Análise da Tarefa</h3>
                  </div>
                  <div className="italic text-sm text-zinc-800 dark:text-zinc-200">
                     "{issue.Justification}"
                  </div>
               </section>

               <section className="transition-all hover:shadow-lg p-4 rounded-xl bg-white/30 dark:bg-zinc-900/30 border border-zinc-200/30 dark:border-zinc-800/30 backdrop-blur-sm">
                  <h3 className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-4">
                     Descrição Original
                  </h3>

                  <div className="markdown-container text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                     <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                           h1: ({ node, ...props }) => <h1 className="text-lg font-bold my-4 border-b pb-1 border-zinc-200 dark:border-zinc-800" {...props} />,
                           h2: ({ node, ...props }) => <h2 className="text-md font-bold my-3" {...props} />,
                           ul: ({ node, ...props }) => <ul className="list-disc pl-5 my-3 space-y-1" {...props} />,
                           ol: ({ node, ...props }) => <ol className="list-decimal pl-5 my-3 space-y-1" {...props} />,
                           code: ({ node, ...props }) => <code className="bg-zinc-100 dark:bg-zinc-800 px-1 rounded font-mono text-xs text-red-500" {...props} />,
                           pre: ({ node, ...props }) => <pre className="bg-zinc-100 dark:bg-zinc-950 p-4 rounded-lg my-4 overflow-x-auto border border-zinc-200 dark:border-zinc-800" {...props} />,
                           table: ({ node, ...props }) => <table className="min-w-full border-collapse border border-zinc-200 dark:border-zinc-800 my-4" {...props} />,
                           th: ({ node, ...props }) => <th className="border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-2 text-left" {...props} />,
                           td: ({ node, ...props }) => <td className="border border-zinc-200 dark:border-zinc-800 p-2" {...props} />,
                        }}
                     >
                        {issue.Description || "_Nenhuma descrição fornecida no GitLab._"}
                     </ReactMarkdown>
                  </div>
               </section>
            </div>

            <div className="p-5 border-t border-zinc-100/30 dark:border-zinc-800/30 bg-white/20 dark:bg-zinc-900/20 backdrop-blur-lg flex flex-col sm:flex-row items-center justify-between gap-3 transition-all">

               {/* Botão resolvido à esquerda */}
               <button
                  onClick={handleArchiveClick}
                  disabled={isArchiving}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white/10 dark:bg-zinc-800/30 backdrop-blur-md border border-white/20 dark:border-zinc-700/30 text-white font-semibold text-sm shadow-md hover:shadow-lg hover:bg-white/20 dark:hover:bg-zinc-800/40 transition-all transform hover:-translate-y-0.5 active:scale-95"
               >
                  {isArchiving ? (
                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                     <>
                        <IoCheckmarkDoneSharp size={16} className="animate-pulse-slow text-green-400" />
                        Resolvido
                     </>
                  )}
               </button>

               {/* RICE_SCORE centralizado */}
               <div className="text-[10px] text-zinc-400 font-mono text-center flex-1">
                  RICE_SCORE: {issue.RICEScore.toFixed(1)}
               </div>

               {/* GitLab permanece igual */}
               <a
                  href={issue.WebURL}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-white/10 dark:bg-zinc-800/30 backdrop-blur-md border border-white/20 dark:border-zinc-700/30 text-white font-bold text-sm shadow-md hover:shadow-lg hover:bg-white/20 dark:hover:bg-zinc-800/40 transition-all transform hover:-translate-y-0.5 active:scale-95"
               >
                  <SiGitlab size={18} />
                  GitLab
                  <IoOpenOutline size={18} />
               </a>
            </div>
         </div>
      </div>
   );
};
