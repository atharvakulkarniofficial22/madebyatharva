"use client";

import { motion } from "framer-motion";
import type { Project } from "@/lib/types";
import MediaTile from "./MediaTile";

/** Long-form video: just the 16:9 frame. No text underneath. */
export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <MediaTile project={project} onOpen={onOpen} className="aspect-video w-full" />
    </motion.div>
  );
}
