"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getContent } from "@/lib/content";

export default function ProjectsIndexPage() {
  const content = getContent();

  return (
    <div className="pt-32 sm:pt-36 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          href="/#works"
          className="theme-pill-back inline-flex items-center gap-2 text-sm font-medium px-3.5 py-2 rounded-full mb-8 transition-all duration-300"
        >
          <ArrowLeft className="h-4 w-4" />
          返回首页
        </Link>

        <header className="mb-12">
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground mb-2">
            / 项目与方法论
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            实战案例与 AI 工作流
          </h1>
          <p className="mt-3 text-muted-foreground max-w-2xl leading-relaxed">
            涵盖 AI 项目作品集、9 账号 AI 混剪矩阵、30+ 餐饮商家抖音本地生活交付、10 店外卖 SOP 及腾讯安全策略实践。
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.projects.map((project) => {
            const p = project.zh;
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card hover:border-foreground/30 transition-all duration-300 hover:-translate-y-1"
              >
                {project.image && (
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-950">
                    <Image
                      src={project.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-lg font-semibold leading-snug mb-2 group-hover:text-foreground">
                    {p.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {p.summary}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground/70 group-hover:text-foreground">
                    查看详细拆解
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
