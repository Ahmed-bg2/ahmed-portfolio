export type CertificationAccent = "nvidia" | "cisco" | "networking" | "cybersecurity" | "aws";

export type Certification = {
  slug: string;
  title: string;
  provider: string;
  issued: string;
  description: string;
  skills: string[];
  accent: CertificationAccent;
  credentialId?: string;
  credentialUrl?: string;
  certificateImage: string;
  imageWidth?: number;
  imageHeight?: number;
};

export const certifications: Certification[] = [
  {
    slug: "nvidia-fundamentals-of-deep-learning",
    title: "Fundamentals of Deep Learning",
    provider: "NVIDIA Deep Learning Institute",
    issued: "Nov 23, 2026",
    description:
      "NVIDIA Certificate of Competency recognizing practical competence in foundational deep learning concepts and neural network training.",
    skills: ["Deep Learning", "Neural Networks", "Model Training", "NVIDIA DLI"],
    accent: "nvidia",
    credentialId: "EFKWozAkTm2stcgDGSPktg",
    credentialUrl: "https://learn.nvidia.com/certificates?id=EFKWozAkTm2stcgDGSPktg",
    certificateImage: "/certifications/nvidia-fundamentals-of-deep-learning.jpg",
    imageWidth: 1400,
    imageHeight: 1610
  },
  {
    slug: "ccna-introduction-to-networks",
    title: "CCNA: Introduction to Networks",
    provider: "Cisco Networking Academy",
    issued: "Mar 05, 2026",
    description:
      "Network architecture fundamentals, Ethernet switching, IPv4/IPv6 addressing, connectivity protocols, and small-network configuration.",
    skills: ["Networking", "Ethernet", "IP Addressing", "Connectivity"],
    accent: "cisco",
    credentialUrl: "https://www.credly.com/badges/bb1853cc-8282-404e-bebd-6bc7294829a0/public_url",
    certificateImage: "/certifications/ccna-introduction-to-networks.jpg"
  },
  {
    slug: "ccna-switching-routing-wireless-essentials",
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    provider: "Cisco Networking Academy",
    issued: "Mar 09, 2026",
    description:
      "VLAN design, inter-VLAN routing, switching security hardening, WLAN deployment, and IPv4/IPv6 routing concepts.",
    skills: ["VLANs", "Routing", "Switching Security", "Wireless"],
    accent: "networking",
    credentialUrl: "https://www.credly.com/badges/85e29099-3148-4aef-9a18-f6b9749b919e/public_url",
    certificateImage: "/certifications/ccna-switching-routing-wireless-essentials.jpg"
  },
  {
    slug: "introduction-to-cybersecurity",
    title: "Introduction to Cybersecurity",
    provider: "Cisco Networking Academy",
    issued: "Mar 27, 2026",
    description:
      "Core cybersecurity principles including threat landscapes, network vulnerabilities, threat detection, privacy, and data confidentiality.",
    skills: ["Cybersecurity", "Threat Detection", "Vulnerabilities", "Data Privacy"],
    accent: "cybersecurity",
    credentialUrl: "https://www.credly.com/badges/c9dcbe6e-21cd-428f-ab58-e1bd22757382/public_url",
    certificateImage: "/certifications/introduction-to-cybersecurity.jpg"
  },
  {
    slug: "aws-academy-cloud-foundations",
    title: "AWS Academy Graduate — Cloud Foundations",
    provider: "AWS Academy · Amazon Web Services",
    issued: "May 12, 2026",
    description:
      "AWS cloud architecture, core compute/storage/networking services, shared security model, cloud economics, and pricing.",
    skills: ["AWS Cloud", "Cloud Architecture", "Core Services", "Cloud Economics"],
    accent: "aws",
    credentialUrl: "https://www.credly.com/badges/86554329-9114-453a-8f8b-929b9265198e/public_url",
    certificateImage: "/certifications/aws-academy-cloud-foundations.jpg"
  }
];

export const getCertificationBySlug = (slug: string) =>
  certifications.find((certification) => certification.slug === slug);
