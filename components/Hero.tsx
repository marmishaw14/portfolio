'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import { SiGithub, SiSubstack, SiX } from '@icons-pack/react-simple-icons'
import { Button } from '@/components/ui/button'
import AnimatedGridPatternDemo from '@/components/AnimatedGridPatternDemo'
import { ShineBorder } from '@/components/ui/shine-border'

export default function Hero() {
  const [imageError, setImageError] = useState(false)

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-foreground/10 px-5 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 lg:px-8"
    >
      <AnimatedGridPatternDemo className="opacity-55" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-20">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-foreground/45">
              Software Developer · Community Builder · Tech Generalist
            </p>
            <h1 className="max-w-xl text-5xl leading-[0.98] text-foreground sm:text-6xl lg:text-7xl">
              Hi, I&apos;m
              <br />
              McCauley.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-foreground/60 sm:text-lg">
              I build the full stack and developer communities.
              I like{' '}
              <a
                href="https://github.com/marmishaw14/homelab"
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline decoration-foreground/35 underline-offset-4 transition-colors hover:decoration-foreground"
              >
                homelabbing
              </a>{' '}
              too!
              I&apos;m a final-year RRC Polytechnic student studying{' '}
              <a
                href="https://www.rrc.ca/explore/program/application-development-and-delivery/"
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline decoration-foreground/35 underline-offset-4 transition-colors hover:decoration-foreground"
              >
                Application Development and Delivery
              </a>
              , working as an incoming Software Developer Co-op at Manitoba Liquor & Lotteries.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild className="bg-foreground text-background hover:bg-foreground/85">
                <a href="mailto:mtarmishaw14@gmail.com">
                  Contact me
                  <Mail aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-foreground/15 bg-foreground/5 text-foreground hover:bg-foreground/10 hover:text-foreground"
              >
                <a href="#projects">
                  View projects
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <a
                href="https://github.com/marmishaw14"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 text-foreground/55 transition-colors hover:border-foreground/35 hover:text-foreground"
                aria-label="GitHub"
              >
                <SiGithub className="h-4 w-4" aria-hidden="true" title="" />
              </a>
              <a
                href="https://www.linkedin.com/in/mccauley-armishaw/"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 text-foreground/55 transition-colors hover:border-foreground/35 hover:text-foreground"
                aria-label="LinkedIn"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://substack.com/@mccauleyarmishaw"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 text-foreground/55 transition-colors hover:border-foreground/35 hover:text-foreground"
                aria-label="Substack"
              >
                <SiSubstack className="h-4 w-4" aria-hidden="true" title="" />
              </a>
              <a
                href="https://x.com/mccauleycodes"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 text-foreground/55 transition-colors hover:border-foreground/35 hover:text-foreground"
                aria-label="X (Twitter)"
              >
                <SiX className="h-4 w-4" aria-hidden="true" title="" />
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/[0.06] p-3">
                <ShineBorder
                  borderWidth={2}
                  duration={10}
                  shineColor="#A07CFE"
                />
                <div className="group/avatar relative aspect-[4/4.35] overflow-hidden rounded-2xl bg-gradient-to-br from-[#22222a] via-[#272235] to-[#4d3d69]">
                  <Image
                    src="/fr3sh_pfp.jpg"
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover/avatar:scale-105 motion-reduce:transition-none"
                    sizes="(min-width: 1024px) 304px, 384px"
                  />
                  {!imageError ? (
                    <Image
                      src="/mccauley-sf-pfp.jpg"
                      alt="McCauley Armishaw"
                      fill
                      className="object-cover transition-all duration-500 group-hover/avatar:scale-105 group-hover/avatar:opacity-0 motion-reduce:transition-none"
                      sizes="(min-width: 1024px) 304px, 384px"
                      priority
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="h-full bg-[radial-gradient(circle_at_75%_20%,rgba(160,124,254,0.35),transparent_42%)]" />
                  )}
                </div>
                <div className="px-2 pb-2 pt-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-foreground/40">
                    Currently
                  </p>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    Incoming SWE Co-op @ Manitoba Liquor & Lotteries
                  </p>
                </div>
              </div>

              <div className="group absolute -right-3 -top-5 z-20">
                <a
                  href="https://www.cansbridgescholars.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="relative block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
                  aria-label="Cansbridge Scholars, Meraki Cohort, Fall 2025"
                >
                  <span className="absolute inset-0 rounded-full bg-[#A07CFE]/35 blur-md transition-opacity group-hover:opacity-80" />
                  <span className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-foreground/30 bg-black/70 shadow-lg backdrop-blur sm:h-16 sm:w-16">
                    <Image
                      src="/badges/cansbridge.jpg"
                      alt="Cansbridge Scholars"
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </span>
                </a>
                <div className="pointer-events-none absolute right-0 top-[4.5rem] w-52 translate-y-1 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="rounded-xl border border-foreground/15 bg-background/90 p-3 text-sm text-foreground shadow-xl backdrop-blur">
                    <p className="font-semibold">Cansbridge Scholars</p>
                    <p className="mt-1 text-foreground/55">
                      Meraki Cohort · Fall 2025
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          id="about"
          className="mt-14 grid gap-6 border-t border-foreground/10 pt-7 sm:grid-cols-3 lg:mt-16"
        >
          {[
            ['Based in', 'Winnipeg, Manitoba (open to relocation)'],
            ['Previously', 'IT Business Analyst, Manitoba Liquor & Lotteries'],
            ['Currently learning more about...', 'AI · Data · Computer Vision'],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-sm font-semibold text-foreground/35">{label}</p>
              <p className="mt-1 text-base font-semibold text-foreground/75 sm:text-lg">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
