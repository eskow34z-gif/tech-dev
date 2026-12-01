"use client";

import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-dvh flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--bg-deep)_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_65%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-xl px-6 text-center"
      >
        <span className="bg-gradient-to-r from-accent via-[#3B82F6] to-accent bg-clip-text text-transparent text-[clamp(100px,20vw,180px)] font-bold leading-none tracking-tighter block">
          404
        </span>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-4 mb-3">
          Cette page n&apos;existe pas
        </h1>

        <p className="text-foreground-muted text-base sm:text-lg leading-relaxed max-w-md mx-auto mb-10">
          La page que vous cherchez a été déplacée ou n&apos;existe plus.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" href="/">
            <ArrowLeft size={18} />
            Retour à l&apos;accueil
          </Button>
          <Button variant="outline" size="lg" href="/#contact">
            Nous contacter
            <MessageCircle size={16} />
          </Button>
        </div>
      </motion.div>
    </main>
  );
}
