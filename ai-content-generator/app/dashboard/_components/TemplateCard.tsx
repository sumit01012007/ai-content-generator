import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function TemplateCard({ item }: any) {
  return (
    <Link href={`/dashboard/content/${item.slug}`}>
      <div className="group h-full rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 flex items-center justify-center">
          <Image
            src={item.icon}
            alt={item.name}
            width={50}
            height={50}
          />
        </div>

        <h2 className="mt-5 text-xl font-bold text-white">
          {item.name}
        </h2>

        <p className="mt-3 text-slate-400 line-clamp-3">
          {item.desc}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="rounded-full bg-gradient-to-r from-violet-500/20 to-blue-500/20 px-3 py-1 text-xs text-violet-300">
            {item.category}
          </span>

          <ArrowRight className="h-5 w-5 text-slate-500 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}