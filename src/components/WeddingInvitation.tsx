"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
} from "motion/react";
import {
  useRef,
  useState,
} from "react";

import Countdown from "./Countdown";
import { wedding } from "@/data/wedding";

export default function WeddingInvitation() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] =
    useState(false);

  const audioRef =
    useRef<HTMLAudioElement | null>(null);

  async function openInvitation() {
    setOpened(true);

    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setMusicPlaying(true);
      } catch {
        setMusicPlaying(false);
      }
    }
  }

  async function toggleMusic() {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setMusicPlaying(true);
      } catch {
        setMusicPlaying(false);
      }
    } else {
      audio.pause();
      setMusicPlaying(false);
    }
  }

  const whatsappMessage = encodeURIComponent(
    `Hello ${wedding.bride} & ${wedding.groom}! Thank you for inviting me. I would like to RSVP for your wedding.`
  );

  const whatsappUrl =
    `https://wa.me/${wedding.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/wedding.mp3"
        loop
      />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.section
            className="invitationOpening"
            key="opening"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.05,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <motion.div
              className="openingCard"
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
              }}
            >
              <p className="openingSmall">
                YOU ARE INVITED
              </p>

              <div className="weddingSeal">
                <span>
                  {wedding.groom.charAt(0)}
                </span>

                <small>&</small>

                <span>
                  {wedding.bride.charAt(0)}
                </span>
              </div>

              <h1 className="openingNames">
                {wedding.groom}
                <span>&</span>
                {wedding.bride}
              </h1>

              <p className="openingDate">
                {wedding.dateText}
              </p>

              <button
                className="openButton"
                onClick={openInvitation}
              >
                Open Invitation
              </button>
            </motion.div>
          </motion.section>
        ) : (
          <motion.main
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1,
            }}
          >
            {/* HERO */}

            <section className="hero">
              <div className="heroOverlay" />

              <motion.div
                className="heroContent"
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1.4,
                }}
              >
                <p className="eyebrow">
                  TOGETHER WITH THEIR FAMILIES
                </p>

                <h1 className="heroNames">
                  <span>{wedding.groom}</span>

                  <small>&</small>

                  <span>{wedding.bride}</span>
                </h1>

                <p className="heroText">
                  Joyfully invite you to celebrate
                  their wedding
                </p>

                <div className="heroDate">
                  {wedding.dateText}
                </div>

                <a
                  href="#our-story"
                  className="outlineButton"
                >
                  Our Story
                </a>
              </motion.div>

              <div className="scrollIndicator">
                <span>SCROLL</span>
                <div />
              </div>
            </section>

            {/* INTRO */}

            <section className="section introSection">
              <motion.div
                className="sectionInner"
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 1,
                }}
              >
                <p className="sectionLabel">
                  SAVE THE DATE
                </p>

                <h2 className="sectionTitle">
                  We&apos;re Getting Married
                </h2>

                <div className="smallDivider">
                  ♥
                </div>

                <p className="sectionText">
                  We would be honored to have you
                  join us as we begin our new
                  journey together.
                </p>

                <Countdown
                  targetDate={wedding.weddingDate}
                />
              </motion.div>
            </section>

            {/* STORY */}

            <section
              className="storySection"
              id="our-story"
            >
              <div className="storyImage">
                <Image
                  src="/images/story.jpeg"
                  alt={`${wedding.groom} and ${wedding.bride}`}
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                  className="coverImage"
                />
              </div>

              <motion.div
                className="storyContent"
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1,
                }}
              >
                <p className="sectionLabel">
                  THE BEGINNING
                </p>

                <h2 className="sectionTitle">
                  {wedding.storyTitle}
                </h2>

                <p className="sectionText">
                  {wedding.story}
                </p>

                <div className="signature">
                  {wedding.groom} &{" "}
                  {wedding.bride}
                </div>
              </motion.div>
            </section>

            {/* WEDDING DETAILS */}

            <section className="section detailsSection">
              <motion.div
                className="sectionInner"
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1,
                }}
              >
                <p className="sectionLabel">
                  WHEN & WHERE
                </p>

                <h2 className="sectionTitle">
                  Wedding Details
                </h2>

                <div className="detailGrid">
                  <div className="detailCard">
                    <span className="detailNumber">
                      01
                    </span>

                    <h3>Date</h3>

                    <p>
                      {wedding.dateText}
                    </p>
                  </div>

                  <div className="detailCard">
                    <span className="detailNumber">
                      02
                    </span>

                    <h3>Time</h3>

                    <p>
                      {wedding.timeText}
                    </p>
                  </div>

                  <div className="detailCard">
                    <span className="detailNumber">
                      03
                    </span>

                    <h3>Venue</h3>

                    <p>{wedding.venue}</p>

                    <small>
                      {wedding.address}
                    </small>
                  </div>
                </div>

                <a
                  href={wedding.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="darkButton"
                >
                  View Location
                </a>
              </motion.div>
            </section>

            {/* QUOTE */}

            <section className="quoteSection">
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.95,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1.2,
                }}
              >
                <div className="quoteMark">
                  “
                </div>

                <p>{wedding.quote}</p>

                <span>
                  {wedding.groom} &{" "}
                  {wedding.bride}
                </span>
              </motion.div>
            </section>

            {/* GALLERY */}

            <section className="section gallerySection">
              <div className="wideContainer">
                <div className="galleryHeading">
                  <p className="sectionLabel">
                    MEMORIES
                  </p>

                  <h2 className="sectionTitle">
                    Our Gallery
                  </h2>
                </div>

                <div className="galleryGrid">
                  {wedding.gallery.map(
                    (image, index) => (
                      <motion.div
                        className="galleryItem"
                        key={image}
                        initial={{
                          opacity: 0,
                          y: 30,
                        }}
                        whileInView={{
                          opacity: 1,
                          y: 0,
                        }}
                        viewport={{
                          once: true,
                        }}
                        transition={{
                          duration: 0.8,
                          delay: index * 0.1,
                        }}
                      >
                        <Image
                          src={image}
                          alt={`Wedding memory ${
                            index + 1
                          }`}
                          fill
                          sizes="(max-width: 700px) 100vw, 50vw"
                          className="coverImage"
                        />
                      </motion.div>
                    )
                  )}
                </div>
              </div>
            </section>

            {/* RSVP */}

            <section className="rsvpSection">
              <motion.div
                className="rsvpCard"
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1,
                }}
              >
                <p className="sectionLabel">
                  PLEASE JOIN US
                </p>

                <h2>
                  Will You Be There?
                </h2>

                <p>
                  Your presence would make our day
                  even more special. Please confirm
                  your attendance with us.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lightButton"
                >
                  RSVP via WhatsApp
                </a>
              </motion.div>
            </section>

            {/* FOOTER */}

            <footer className="footer">
              <div className="footerMonogram">
                {wedding.groom.charAt(0)}
                <span>♥</span>
                {wedding.bride.charAt(0)}
              </div>

              <h3>
                {wedding.groom} &{" "}
                {wedding.bride}
              </h3>

              <p>{wedding.dateText}</p>

              <small>
                We can&apos;t wait to celebrate
                with you.
              </small>
            </footer>

            {/* MUSIC BUTTON */}

            <button
              className={`musicButton ${
                musicPlaying
                  ? "musicPlaying"
                  : ""
              }`}
              onClick={toggleMusic}
              aria-label="Toggle wedding music"
            >
              {musicPlaying ? "♫" : "♪"}
            </button>
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}