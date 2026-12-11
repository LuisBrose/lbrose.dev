"use client"

import { useState, useRef, useLayoutEffect } from "react"
import Image from "next/image"
import { GithubIcon, LinkedinIcon, CopyIcon, AtSignIcon } from "lucide-animated"
import { BriefcaseBusiness, ChevronDown, CodeXml, History, MapPin } from "lucide-react"
import { toast } from "sonner"
import { ProductCard } from "@/components/product-card"
import { GlowCard } from "@/components/glow-card"
import { buttonVariants } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { ParticleLogo3d } from "@/components/particle-logo-3d"
import { products } from "@/data/products"
import { useThemeTransition } from "@/hooks/use-theme-transition"
import { useGithubStatsImages } from "@/hooks/use-github-stats-images"

const linkedinProfileUrl = "https://www.linkedin.com/in/luisbrose/"

function MoreLink({ href, onClick }: { href: string; onClick: (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <a href={href} onClick={onClick(href)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group">
      <span>More</span>
      <ChevronDown className="size-4 animate-bounce" />
    </a>
  )
}

function SocialButton({
  href,
  label,
  icon,
  iconRef,
  onMouseEnter,
  onMouseLeave,
}: {
  href: string
  label: string
  icon: React.ReactNode
  iconRef?: React.RefObject<{ startAnimation: () => void; stopAnimation: () => void } | null>
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center h-9 md:h-10 px-4 md:px-5 text-sm md:text-base font-medium rounded-md border border-border bg-background hover:bg-muted transition-colors w-[7rem] md:w-[7.5rem]"
      onMouseEnter={() => {
        iconRef?.current?.startAnimation()
        onMouseEnter?.()
      }}
      onMouseLeave={() => {
        iconRef?.current?.stopAnimation()
        onMouseLeave?.()
      }}
    >
      <span className="inline-flex items-center gap-1.5 md:gap-2 [&_svg]:size-[1em]">
        {icon}
        {label}
      </span>
    </a>
  )
}

export default function Home() {
  const [githubStreakFailed, setGithubStreakFailed] = useState(false)
  const [githubLangsFailed, setGithubLangsFailed] = useState(false)
  const { isDark, mounted, resolvedTheme, themeCounter } = useThemeTransition()
  const { streakLoaded: githubStreakLoaded, langsLoaded: githubLangsLoaded, onStreakLoad, onLangsLoad } =
    useGithubStatsImages(themeCounter)
  const prevTheme = useRef(resolvedTheme)
  const email = "contact@lbrose.dev"

  const linkedinIconRef = useRef<React.ComponentRef<typeof LinkedinIcon>>(null)
  const githubIconRef = useRef<React.ComponentRef<typeof GithubIcon>>(null)
  const emailIconRef = useRef<React.ComponentRef<typeof AtSignIcon>>(null)
  const copyIconRef = useRef<React.ComponentRef<typeof CopyIcon>>(null)

  useLayoutEffect(() => {
    if (mounted && resolvedTheme !== prevTheme.current) {
      prevTheme.current = resolvedTheme
      setGithubStreakFailed(false)
      setGithubLangsFailed(false)
    }
  }, [resolvedTheme, mounted])

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email)
    toast.success("Email copied to clipboard")
  }

  const handleAnchorClick = (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return
    event.preventDefault()
    const id = href.slice(1)
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: "smooth", block: "start" })
    if (window.history?.replaceState) {
      window.history.replaceState(null, "", href)
    }
  }

  return (
    <div className="min-h-screen">
      <section
        id="home"
        className="container mx-auto px-4 py-8 md:py-16 flex flex-col items-center scroll-mt-20 relative"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none">
          <div className="pointer-events-auto">
            <ParticleLogo3d color={isDark ? "#a1a1aa" : "#1a1a1a"} />
          </div>
        </div>
        <div className="relative z-10 flex flex-col pointer-events-none items-center min-h-[calc(100vh-10rem)]">
          <div className="h-[300px] md:h-[350px] pointer-events-none" />
          <div className="pointer-events-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Luis Brose</h1>
            <p className="mt-2 text-lg text-muted-foreground">Software Developer</p>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center pointer-events-auto">
              <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-2">
                <SocialButton
                  href={linkedinProfileUrl}
                  label="LinkedIn"
                  icon={<LinkedinIcon ref={linkedinIconRef} />}
                  iconRef={linkedinIconRef}
                />
                <MoreLink href="#about" onClick={handleAnchorClick} />
              </div>
              <div className="flex items-center gap-2">
                <SocialButton
                  href="https://github.com/LuisBrose"
                  label="GitHub"
                  icon={<GithubIcon ref={githubIconRef} />}
                  iconRef={githubIconRef}
                />
                <MoreLink href="#about" onClick={handleAnchorClick} />
              </div>
            </div>
          </div>

          <div className="flex flex-nowrap justify-center items-center gap-2 md:gap-3 pointer-events-auto">
            <span className="text-sm md:text-base text-muted-foreground shrink-0">{email}</span>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center justify-center h-8 px-2.5 md:px-3 text-sm font-medium rounded-md border border-border bg-background hover:bg-muted transition-colors shrink-0"
              onMouseEnter={() => emailIconRef.current?.startAnimation()}
              onMouseLeave={() => emailIconRef.current?.stopAnimation()}
            >
              <span className="inline-flex items-center gap-1 [&_svg]:size-[1em]">
                <AtSignIcon ref={emailIconRef} />
                Mail
              </span>
            </a>
            <button
              onClick={copyEmail}
              className="inline-flex items-center justify-center h-8 px-2.5 md:px-3 text-sm font-medium rounded-md border border-border bg-background hover:bg-muted transition-colors shrink-0"
              onMouseEnter={() => copyIconRef.current?.startAnimation()}
              onMouseLeave={() => copyIconRef.current?.stopAnimation()}
            >
              <span className="inline-flex items-center gap-1 [&_svg]:size-[1em]">
                <CopyIcon ref={copyIconRef} />
                Copy
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <div id="about" className="scroll-mt-24">
          <h2 className="text-2xl font-bold mb-6">About</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <GlowCard className="rounded-lg md:self-stretch!">
            <Card className="gap-0 pt-0 md:h-full">
              <CardHeader className="flex items-center gap-4 border-b px-5 pt-5 pb-4">
                <Image
                  src="/profile_pic.jpg"
                  alt=""
                  width={64}
                  height={64}
                  className="size-14 shrink-0 rounded-full object-cover ring-1 ring-border"
                />
                <div>
                  <CardTitle className="text-lg font-semibold">Luis Brose</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    M.Sc. in Computer Science<br />
                    Stralsund University of Applied Sciences
                  </p>
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-evenly gap-4 px-5 py-5 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <BriefcaseBusiness aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  <div className="space-y-1">
                    <p>
                      Working at{" "}
                      <a href="https://www.greifswald.de/de/" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:underline">
                        Universitäts- und Hansestadt Greifswald
                      </a>
                    </p>
                    <p className="text-xs">Since <time dateTime="2026-12-01">December 1, 2026</time></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <History aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  <div className="space-y-1">
                    <p>
                      Previously at{" "}
                      <a href="https://www.intero-technologies.de/" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:underline">
                        Intero Technologies
                      </a>
                    </p>
                    <p className="text-xs">
                      <time dateTime="2023-09-01">September 1, 2023</time> –{" "}
                      <time dateTime="2026-11-30">November 30, 2026</time>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  <p>Based in Stralsund, Germany</p>
                </div>
                <div className="flex items-start gap-3">
                  <CodeXml aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  <p>Interested in full-stack development, software design, and UX</p>
                </div>
              </CardContent>
              <CardFooter className="px-5 py-3">
                <a
                  href={linkedinProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  <LinkedinIcon aria-hidden="true" />
                  View LinkedIn Profile
                </a>
              </CardFooter>
            </Card>
          </GlowCard>
          
          <GlowCard className="rounded-lg md:self-stretch!">
            <a href="https://github.com/LuisBrose" target="_blank" rel="noopener noreferrer" className="block md:h-full">
              <Card className="p-0 gap-0 md:h-full">
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-base">GitHub Stats <span className="text-muted-foreground">personal projects</span></CardTitle>
                </CardHeader>
                <div className="github-card flex flex-1 flex-col justify-evenly">
                    {githubStreakFailed ? (
                      <div className="flex items-center gap-3 px-4 py-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                          <GithubIcon size={20} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">LuisBrose</p>
                          <p className="text-xs text-muted-foreground">github.com/LuisBrose</p>
                        </div>
                      </div>
                    ) : (
                      <div className="relative w-full shrink-0 overflow-hidden" style={{ aspectRatio: "464/183" }}>
                        {(!mounted || !githubStreakLoaded) && <Skeleton className="absolute inset-0 rounded-none z-0" />}
                        {mounted && (
                          <img
                            src={`${isDark ? "/gh-streak-dark.svg" : "/gh-streak.svg"}?t=${themeCounter}`}
                            alt="GitHub contribution streak for LuisBrose"
                            className={`absolute inset-0 w-full h-full object-fill z-10 ${githubStreakLoaded ? "opacity-100" : "opacity-0"}`}
                            suppressHydrationWarning
                            onLoad={onStreakLoad}
                          />
                        )}
                      </div>
                    )}
                    {githubLangsFailed ? (
                      <div className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground px-4 pb-3">
                        <GithubIcon size={16} />
                        <span>Top languages</span>
                      </div>
                    ) : (
                      <div className="relative w-full shrink-0 overflow-hidden" style={{ aspectRatio: "464/255" }}>
                        {(!mounted || !githubLangsLoaded) && <Skeleton className="absolute inset-0 rounded-none z-0" />}
                        {mounted && (
                          <img
                            src={`${isDark ? "/gh-langs-dark.svg" : "/gh-langs.svg"}?t=${themeCounter}`}
                            alt="Top languages for LuisBrose"
                            className={`absolute inset-0 w-full h-full object-fill z-10 ${githubLangsLoaded ? "opacity-100" : "opacity-0"}`}
                            suppressHydrationWarning
                            onLoad={onLangsLoad}
                          />
                        )}
                      </div>
                    )}
                  </div>
              </Card>
            </a>
          </GlowCard>
        </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <div id="projects" className="scroll-mt-24">
          <h2 className="text-2xl font-bold mb-6">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {products.map((product) => (
              <ProductCard key={product.title} {...product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
