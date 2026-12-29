"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { SectionWrapper } from "@/components/SectionWrapper";

export default function ProjectDetailClient({ project }: { project: ProjectItem }) {
  const p = project.zh;

  return (
    <div className="pt-36 sm:pt-40 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/#works"
          onClick={(e) => {
            if (typeof window !== "undefined" && window.location.pathname === "/") {
              e.preventDefault();
              document.getElementById("works")?.scrollIntoView({ behavior: "smooth", block: "start" });
              history.pushState(null, "", "#works");
            }
          }}
          className="theme-pill-back inline-flex items-center gap-2 text-sm font-medium px-3.5 py-2 rounded-full mb-10 group transition-all duration-300"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          返回项目与方法论
        </Link>

        <SectionWrapper>
          <div className="mb-10">
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="accent" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              {p.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {p.summary}
            </p>

            {project.links && project.links.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-8">
                {project.links.map((link, i) => {
                  const primary = i === 0;
                  return (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-semibold hover:-translate-y-0.5 transition-all duration-300 ${
                        primary ? "theme-cta-primary" : "theme-cta-secondary"
                      }`}
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </SectionWrapper>

        {project.image && (
          <SectionWrapper delay={0.06}>
            <div className="relative mx-auto mb-12 aspect-[4/5] max-w-md w-full overflow-hidden rounded-2xl border border-border bg-zinc-950 shadow-xl">
              <Image
                src={project.image}
                alt={p.title}
                fill
                sizes="(max-width: 768px) 92vw, 448px"
                className="object-contain"
              />
            </div>
          </SectionWrapper>
        )}

        <div className="space-y-10">
          <SectionWrapper delay={0.1}>
            <div>
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <span className="h-6 w-1 bg-red-500 rounded-full" />
                业务痛点
              </h2>
              <p className="text-muted-foreground leading-relaxed">{p.problem}</p>
            </div>
          </SectionWrapper>

          <SectionWrapper delay={0.15}>
            <div>
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <span className="h-6 w-1 bg-blue-500 rounded-full" />
                落地动作
              </h2>
              <p className="text-muted-foreground leading-relaxed">{p.action}</p>
            </div>
          </SectionWrapper>

          <SectionWrapper delay={0.2}>
            <div>
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <span className="h-6 w-1 bg-green-500 rounded-full" />
                实际成果
              </h2>
              <p className="text-muted-foreground leading-relaxed">{p.result}</p>
            </div>
          </SectionWrapper>

          <SectionWrapper delay={0.25}>
            <div>
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <span className="h-6 w-1 bg-purple-500 rounded-full" />
                方法沉淀
              </h2>
              <p className="text-muted-foreground leading-relaxed">{p.learnings}</p>
            </div>
          </SectionWrapper>

          <SectionWrapper delay={0.3}>
            <div>
              <h2 className="text-xl font-semibold mb-3">工具与能力栈</h2>
              <div className="flex flex-wrap gap-2">
                {p.techStack.map((tech) => (
                  <Badge key={tech} variant="outline" className="text-sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </SectionWrapper>
        </div>
      </div>
    </div>
  );
}
