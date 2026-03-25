import { motion } from "framer-motion";
import logo from "@/assets/logo-renan.jpeg";
import wolfHero from "@/assets/wolf-hero.png";
import bgSmoke from "@/assets/bg-smoke.jpg";
import { MessageCircle, Instagram, MapPin, Flame, Shield, Swords, Trophy, Camera, ChevronDown } from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import LinkCard from "@/components/LinkCard";

const links = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send/?phone=5591992141393&text&type=phone_number&app_absent=0",
    description: "Agende sua aula experimental",
    accent: true,
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/renanpinheirobjj?igsh=M3J4ejM3MzVwdzZk",
    description: "@renanpinheirobjj",
  },
  {
    icon: MapPin,
    label: "Localização",
    href: "https://share.google/8lXmox4q68hnrmU58",
    description: "Venha nos visitar",
  },
];

const stats = [
  { value: "10+", label: "Anos", icon: Shield },
  { value: "150+", label: "Alunos", icon: Flame },
  { value: "🏆", label: "Campeões", icon: Trophy },
];

const portfolioPlaceholders = [
  { id: 1, label: "Competição" },
  { id: 2, label: "Treino" },
  { id: 3, label: "Equipe" },
  { id: 4, label: "Conquistas" },
  { id: 5, label: "Academia" },
  { id: 6, label: "Graduação" },
];

const Index = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center overflow-hidden">
      {/* Background layers */}
      <div className="fixed inset-0 z-0">
        <img src={bgSmoke} alt="" className="w-full h-full object-cover" width={1080} height={1920} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background" />
        {/* Aggressive red slash overlays */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "repeating-linear-gradient(45deg, hsl(0 85% 48%), hsl(0 85% 48%) 1px, transparent 1px, transparent 40px)" }}
        />
      </div>

      {/* Wolf watermark */}
      <motion.div
        initial={{ opacity: 0, scale: 1.3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none"
      >
        <img src={wolfHero} alt="" className="w-[700px] h-[700px] object-contain opacity-[0.06] mt-[-10%]"
          style={{ filter: "drop-shadow(0 0 100px hsl(0 85% 48% / 0.2))" }} width={1024} height={1024} />
      </motion.div>

      <ParticleBackground />

      {/* Aggressive corner cuts */}
      <div className="fixed top-0 left-0 w-32 h-32 pointer-events-none z-[1]">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-transparent" />
        <div className="absolute top-0 left-0 h-full w-[3px] bg-gradient-to-b from-primary to-transparent" />
      </div>
      <div className="fixed top-0 right-0 w-32 h-32 pointer-events-none z-[1]">
        <div className="absolute top-0 right-0 w-full h-[3px] bg-gradient-to-l from-primary to-transparent" />
        <div className="absolute top-0 right-0 h-full w-[3px] bg-gradient-to-b from-primary to-transparent" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-md px-6 py-8">

        {/* Wolf hero — bigger, more aggressive */}
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-2"
        >
          <div className="relative w-52 h-52">
            <div className="absolute inset-0 rounded-full bg-primary/25 blur-[60px] animate-pulse-glow" />
            {/* Aggressive red ring */}
            <div className="absolute -inset-3 rounded-full border-2 border-primary/30 animate-pulse-glow" />
            <div className="absolute -inset-6 rounded-full border border-primary/10" />
            <motion.img
              src={wolfHero}
              alt="Wolf emblem"
              className="w-full h-full object-contain relative z-10"
              animate={{
                filter: [
                  "drop-shadow(0 0 25px hsl(0 85% 48% / 0.4))",
                  "drop-shadow(0 0 50px hsl(0 85% 48% / 0.7))",
                  "drop-shadow(0 0 25px hsl(0 85% 48% / 0.4))",
                ]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              width={1024} height={1024}
            />
          </div>
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mb-4"
        >
          <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-primary/50 to-accent/30 blur-xl animate-pulse-glow" />
          <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-primary/80 shadow-[0_0_40px_hsl(var(--primary)/0.4)]">
            <img src={logo} alt="Renan Pinheiro BJJ" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        {/* Title — aggressive styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-1"
        >
          <h1 className="font-display text-6xl tracking-[0.18em] text-foreground leading-none animate-text-glow">
            RENAN PINHEIRO
          </h1>
          <div className="flex items-center justify-center gap-3 mt-2">
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.6 }}
              className="h-[3px] w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
            <span className="font-heading text-primary text-3xl tracking-[0.5em] font-bold">
              BJJ
            </span>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.6 }}
              className="h-[3px] w-16 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>
        </motion.div>

        {/* Tagline — competition themed */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <Swords className="w-4 h-4 text-primary" />
          <p className="text-muted-foreground text-sm font-heading tracking-[0.3em] uppercase font-semibold">
            Sangue • Suor • Glória
          </p>
          <Swords className="w-4 h-4 text-primary" />
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex gap-4 mb-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
              className="flex flex-col items-center glass-card rounded-xl px-5 py-3 border border-primary/20 hover:border-primary/50 transition-colors duration-300 relative overflow-hidden group"
            >
              {/* Red top accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />
              <stat.icon className="w-4 h-4 text-primary mb-1 group-hover:scale-110 transition-transform" />
              <span className="font-display text-3xl text-foreground leading-none">{stat.value}</span>
              <span className="text-muted-foreground text-[10px] font-heading tracking-[0.2em] uppercase mt-1">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Aggressive separator */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative w-full max-w-[280px] mb-8"
        >
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rotate-45 border border-primary bg-background" />
        </motion.div>

        {/* Link cards */}
        <div className="flex flex-col gap-3.5 w-full">
          {links.map((link, i) => (
            <LinkCard
              key={link.label}
              icon={link.icon}
              label={link.label}
              description={link.description}
              href={link.href}
              index={i}
              accent={link.accent}
            />
          ))}
        </div>

        {/* CTA — more aggressive */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-10 w-full"
        >
          <a href="https://api.whatsapp.com/send/?phone=5591992141393&text&type=phone_number&app_absent=0"
            target="_blank" rel="noopener noreferrer" className="block">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl blur-lg opacity-50 group-hover:opacity-80 transition-all duration-500 animate-pulse-glow" />
              <div className="relative bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-heading text-xl tracking-[0.25em] px-10 py-5 rounded-2xl transition-all duration-500 text-center font-bold shadow-[0_4px_40px_hsl(var(--primary)/0.4)] uppercase flex items-center justify-center gap-3">
                <Swords className="w-6 h-6" />
                AGENDE SUA AULA
                <Swords className="w-6 h-6" />
              </div>
            </motion.div>
          </a>
        </motion.div>

        {/* Portfolio Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="mt-14 w-full"
        >
          {/* Section header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-primary/50" />
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" />
              <h2 className="font-heading text-2xl tracking-[0.3em] text-foreground uppercase font-bold">
                Portfólio
              </h2>
            </div>
            <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-primary/50" />
          </div>

          {/* Portfolio grid */}
          <div className="grid grid-cols-2 gap-3">
            {portfolioPlaceholders.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 1.5 + i * 0.1 }}
                className="relative aspect-square rounded-xl overflow-hidden border border-border/40 hover:border-primary/50 transition-all duration-500 group cursor-pointer glass-card"
              >
                {/* Placeholder content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center group-hover:border-primary/60 transition-colors">
                    <Camera className="w-5 h-5 text-primary/40 group-hover:text-primary/70 transition-colors" />
                  </div>
                  <span className="text-muted-foreground/60 text-xs font-heading tracking-wider uppercase group-hover:text-muted-foreground transition-colors">
                    {item.label}
                  </span>
                </div>
                {/* Hover glow */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                {/* Top accent */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent group-hover:via-primary/50 transition-all" />
              </motion.div>
            ))}
          </div>

          <p className="text-center text-muted-foreground/40 text-xs font-heading tracking-wider mt-4 uppercase">
            Em breve — fotos e vídeos dos treinos e competições
          </p>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-14 flex flex-col items-center gap-4"
        >
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          <p className="text-muted-foreground text-xs font-heading tracking-[0.4em] uppercase font-semibold">
            Nascer • Lutar • Vencer
          </p>
          <p className="text-muted-foreground/30 text-[10px] tracking-widest">
            © 2025 Renan Pinheiro BJJ
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
