import Image from "next/image";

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
      <span className="hero-photo-label">COMMUNITY / IN PERSON</span>
      <div className="hero-portrait-note">
        <span className="hero-portrait-note-dot" aria-hidden="true" />
        <span>Ideas, built with people.</span>
      </div>
      <div className="hero-portrait-id">
        <Image src="/images/portrait-avatar.webp" alt="" width={48} height={48} />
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
