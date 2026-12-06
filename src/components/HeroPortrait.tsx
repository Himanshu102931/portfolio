import Image from "next/image";
import Avatar from "@/components/Avatar";
import MascotBadge from "@/components/MascotBadge";

export default function HeroPortrait() {
  return (
    <figure className="hero-portrait">
      <div className="hero-portrait-orbit hero-portrait-orbit-outer" aria-hidden="true" />
      <div className="hero-portrait-orbit hero-portrait-orbit-inner" aria-hidden="true" />
      <div className="hero-portrait-photo">
        <Image
          src="/images/portrait-community.webp"
          alt="Himanshu speaking into a microphone at a student technology event."
          fill
          priority
          sizes="(max-width: 760px) 90vw, (max-width: 1100px) 48vw, 520px"
        />
      </div>
      <MascotBadge
        outfit="builder"
        pose="climb"
        variant="robot"
        label="BUILD MODE"
        className="hero-mascot-badge"
      />
      <span className="hero-photo-label">COMMUNITY / IN PERSON</span>
      <div className="hero-portrait-note">
        <span className="hero-portrait-note-dot" aria-hidden="true" />
        <span>Ideas, built with people.</span>
      </div>
      <div className="hero-portrait-id">
        <Avatar className="hero-portrait-avatar" />
        <span>
          <strong>Himanshu Gupta</strong>
          <small>B.Tech CSE · AI/ML · 2027</small>
        </span>
      </div>
      <figcaption className="sr-only">
        Himanshu Gupta, a computer science student and community manager.
      </figcaption>
    </figure>
  );
}
