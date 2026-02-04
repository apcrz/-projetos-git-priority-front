import { Issue } from "@/types/issue";

export const IssueCard = ({ issue }: { issue: Issue }) => {
   return (
      <div className="relative rounded-2xl p-4 bg-white/70 dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200/40 dark:border-zinc-800/40 shadow-lg hover:shadow-2xl transition-all duration-300 group">
         <div className="flex justify-between items-start gap-3 mb-3">
            <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 group-hover:text-indigo-500 transition">
               {issue.Title}
            </h3>
            <span className="text-[10px] font-mono text-zinc-400">
               #{issue.IID}
            </span>
         </div>

         <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-4">
            {issue.Justification}
         </p>

         <div className="flex items-center justify-between pt-3 border-t border-zinc-200/40 dark:border-zinc-800/40">
            <span className="text-[10px] font-black uppercase text-indigo-500 tracking-widest">
               Score {issue.RICEScore.toFixed(1)}
            </span>

            <span className="text-[9px] font-bold text-zinc-400 group-hover:text-zinc-600 transition">
               VER →
            </span>
         </div>
      </div>
   );
};
