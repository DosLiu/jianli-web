"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Printer } from "lucide-react";
import { ResumeDocument } from "@/components/system/ResumeDocument";

export default function ResumePage() {
  return (
    <div className="pt-24 sm:pt-28 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 mb-8 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            返回首页
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href="https://ai.liutongxue.com.cn" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3.5 w-3.5" />
                AI 作品集
              </a>
            </Button>
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="h-3.5 w-3.5" />
              打印 / 存为 PDF
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <ResumeDocument />
      </div>
    </div>
  );
}
