import { MdVerified } from 'react-icons/md'
import { PixelSwapImage } from "../components/PixelSwapImage"
import { Link } from 'react-router-dom'

export const Hero = () => {
    return (
        <section
            id="hero"
            className="relative flex items-center justify-center overflow-hidden bg-background pt-30 pb-16">

            <div className="container mx-auto pt-6 md:px-12 pb-0 relative z-10 ">
                <div className="flex flex-col items-center lg:items-start lg:grid lg:grid-cols-[288px_minmax(0,480px)] gap-8 lg:justify-center mx-auto w-fit max-w-full">

                    {/* Left: photo */}
                    <div className="relative shrink-0 mx-auto lg:mx-0 w-[288px] cursor-pointer animate-fade-in animation-delay-200 duration-500">
                        <PixelSwapImage
                            imageA="/y.jpg"
                            imageB="/z.jpg"
                            alt="Shen Sarsale"
                        />
                    </div>

                    {/* Right: name + bio.
                        Type system: mono for name, role, stack and links (same as the rest of the site),
                        sans only for the paragraphs so they stay easy to read. */}
                    <div className="space-y-5 text-center lg:text-left animate-fade-in animation-delay-200">

                        {/* Name */}
                        <h1 className="font-mono text-4xl lg:text-5xl font-medium tracking-tight leading-none flex items-center justify-center lg:justify-start gap-2 lg:-mt-3">
                            <span>Shen Sarsale</span>
                            <MdVerified size={14} className="text-[#1D9BF0] shrink-0" />
                        </h1>

                        {/* Role + stack: same font and weight as the section headings */}
                        <div className="space-y-1.5 max-w-md">
                            <p className="font-mono text-lg lg:text-xl font-medium tracking-tight text-foreground">
                                Full-Stack Software Developer
                            </p>
                            <p className="font-mono text-xs sm:text-sm text-muted-foreground">
                                React.js | TypeScript | Node.js | Express | PostgreSQL
                            </p>
                        </div>

                        {/* Bio */}
                        <div className="space-y-4 max-w-md theme-text text-sm font-medium leading-relaxed text-muted-foreground">
                            <p>
                                I build full-stack web apps with React, Node.js, Express, and PostgreSQL,
                                from the interface to the API to deployment. I've shipped four projects,
                                three of them live.
                            </p>
                            <p>
                                Cum laude BSIT graduate and former web developer intern at Jairosoft,
                                now open to full-stack roles.
                            </p>
                        </div>

                        {/* Links */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 sm:gap-x-6 text-xs font-mono text-muted-foreground pt-2">
                            <a href="https://github.com/Ein-shen" className="hover:text-foreground transition-colors flex items-center gap-1">
                                github <span className="text-[10px]">↗</span>
                            </a>
                            <a href="https://www.linkedin.com/in/shen-anthony-sarsale-a6368a437/" className="hover:text-foreground transition-colors flex items-center gap-1">
                                linkedin <span className="text-[10px]">↗</span>
                            </a>
                            <a href="https://www.instagram.com/shinxtony/" className="hover:text-foreground transition-colors flex items-center gap-1">
                                instagram <span className="text-[10px]">↗</span>
                            </a>
                            <a href="mailto:shensarsale25@gmail.com" className="hover:text-foreground transition-colors flex items-center gap-1">
                                email <span className="text-[10px]">↗</span>
                            </a>
                            <Link
                                to="/cv"
                                className="hover:text-foreground transition-colors flex items-center gap-1"
                            >
                                cv <span className="text-[10px]">↗</span>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}