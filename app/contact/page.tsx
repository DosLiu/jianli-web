"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Github, Globe, MessageCircle, Phone } from "lucide-react";
import { getContent } from "@/lib/content";
import { SectionWrapper } from "@/components/SectionWrapper";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Github,
  Globe,
  ExternalLink,
};

export default function ContactPage() {
  const content = getContent();
  const c = content.contact.zh;
  const [copied, setCopied] = useState(false);

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText("17320146472");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="pt-32 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionWrapper>
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{c.heading}</h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
              {c.description}
            </p>
          </div>
        </SectionWrapper>

        <SectionWrapper delay={0.1}>
          <div className="rounded-2xl border border-border bg-card/50 p-8 sm:p-10">
            <div className="text-center mb-8 space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">电话 / 微信同号</p>
                <button
                  type="button"
                  onClick={copyPhone}
                  className="inline-flex items-center gap-2.5 text-2xl sm:text-3xl font-semibold hover:opacity-80 transition-opacity"
                >
                  <Phone className="h-5 w-5" />
                  <span>{content.contact.phone}</span>
                  {copied ? <Check className="h-5 w-5 text-emerald-600" /> : <Copy className="h-4 w-4 text-muted-foreground" />}
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle className="h-4 w-4" />
                  {copied ? "已复制 17320146472 ✓" : "点击上方号码即可一键复制"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {content.contact.links.map((link) => {
                const Icon = iconMap[link.icon] ?? ExternalLink;
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-border p-4 hover:border-foreground/20 hover:bg-accent/50 transition-all group"
                  >
                    <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{link.label}</p>
                      <p className="text-xs text-muted-foreground truncate">{link.url}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </SectionWrapper>
      </div>
    </div>
  );
}
