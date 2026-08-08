/* TechCarousel.tsx */
import React from "react";
import { useLanguage } from "../i18n/LanguageContext";
import comfyuiLogo from "../assets/images/tech/comfyui.svg";
import minimaxLogo from "../assets/images/tech/minimax.png";
import wanLogo from "../assets/images/tech/wan.png";
import sglangLogo from "../assets/images/tech/sglang.png";
import pytorchLogo from "../assets/images/tech/pytorch.svg";
import runpodLogo from "../assets/images/tech/runpod.svg";
import vastLogo from "../assets/images/tech/vast.svg";
import huggingfaceLogo from "../assets/images/tech/huggingface.svg";
import pythonLogo from "../assets/images/tech/python.svg";
import nodejsLogo from "../assets/images/tech/nodejs.svg";
import reactLogo from "../assets/images/tech/react.svg";
import cloudflareLogo from "../assets/images/tech/cloudflare.svg";
import dockerLogo from "../assets/images/tech/docker.png";
import awsLogo from "../assets/images/tech/aws.svg";
import nvidiaLogo from "../assets/images/tech/nvidia.svg";

interface Technology {
  /** Drives the per-brand class that optically balances each wordmark. */
  slug: string;
  name: string;
  /** Official wordmark, when the project publishes one. */
  logo?: string;
  /** Intrinsic size, so the row reserves its width before the logo loads. */
  width?: number;
  height?: number;
}

const technologies: Technology[] = [
  { slug: "comfyui", name: "ComfyUI", logo: comfyuiLogo, width: 204, height: 57 },
  { slug: "minimax", name: "MiniMax-H3", logo: minimaxLogo, width: 600, height: 200 },
  { slug: "wan", name: "Wan", logo: wanLogo, width: 600, height: 240 },
  // Black Forest Labs publishes a company logotype, not a FLUX wordmark, so
  // FLUX gets the same typographic treatment as SageAttention.
  { slug: "flux", name: "FLUX" },
  { slug: "sglang", name: "SGLang", logo: sglangLogo, width: 600, height: 182 },
  { slug: "sageattention", name: "SageAttention" },
  // Cropped to the wordmark: the emoji reads as a white blob once the strip
  // flattens every logo to a single colour.
  { slug: "huggingface", name: "Hugging Face", logo: huggingfaceLogo, width: 621, height: 100 },
  { slug: "pytorch", name: "PyTorch", logo: pytorchLogo, width: 200, height: 40 },
  { slug: "python", name: "Python", logo: pythonLogo, width: 389, height: 115 },
  { slug: "nvidia", name: "NVIDIA", logo: nvidiaLogo, width: 630, height: 118 },
  { slug: "runpod", name: "RunPod", logo: runpodLogo, width: 698, height: 184 },
  { slug: "vast", name: "Vast", logo: vastLogo, width: 174, height: 46 },
  { slug: "aws", name: "AWS", logo: awsLogo, width: 304, height: 182 },
  { slug: "cloudflare", name: "Cloudflare", logo: cloudflareLogo, width: 101, height: 34 },
  // The mark sits above the wordmark's cap height, so it keeps the full row
  // height instead of being scaled up like the pure wordmarks around it.
  { slug: "docker", name: "Docker", logo: dockerLogo, width: 1202, height: 309 },
  { slug: "nodejs", name: "Node.js", logo: nodejsLogo, width: 267, height: 80 },
  { slug: "react", name: "React", logo: reactLogo, width: 102, height: 33 },
];

const TechItem: React.FC<{ tech: Technology; duplicate?: boolean }> = ({
  tech,
  duplicate = false,
}) => (
  <li className="tech-carousel-item" aria-hidden={duplicate || undefined}>
    {tech.logo ? (
      <img
        className={`tech-carousel-logo tech-carousel-logo-${tech.slug}`}
        src={tech.logo}
        alt={duplicate ? "" : tech.name}
        width={tech.width}
        height={tech.height}
        decoding="async"
        draggable={false}
      />
    ) : (
      <span className="tech-carousel-name">{tech.name}</span>
    )}
  </li>
);

const TechCarousel: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="tech-carousel" aria-label={t.home.technologies}>
      <div className="tech-carousel-viewport">
        {/*
          One track holding the list twice: each item carries its own trailing
          space, so the two halves are exactly equal and translating by -50%
          lands on an identical frame — no seam, no jump.
        */}
        <ul className="tech-carousel-track">
          {technologies.map((tech) => (
            <TechItem key={tech.name} tech={tech} />
          ))}
          {technologies.map((tech) => (
            <TechItem key={`${tech.name}-duplicate`} tech={tech} duplicate />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TechCarousel;
