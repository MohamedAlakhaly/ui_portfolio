import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="h-6 w-6 bg-white rounded-sm flex items-center justify-center">
            <span className="text-black text-xs font-bold">YOUR LOGO</span>
          </div>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="#" className="text-sm font-medium hover:text-purple-400 transition-colors">
            HOME
          </Link>
          <Link href="#about" className="text-sm font-medium hover:text-purple-400 transition-colors">
            ABOUT
          </Link>
          <Link href="#courses" className="text-sm font-medium hover:text-purple-400 transition-colors">
            COURSES
          </Link>
          <Link href="#blog" className="text-sm font-medium hover:text-purple-400 transition-colors">
            BLOG
          </Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            className="hidden md:flex border-white text-white hover:bg-purple-600 hover:text-white hover:border-purple-600"
          >
            SIGN IN
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16  grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6 md:space-y-8">
          <div className="flex flex-col">
            <div className="flex items-center space-x-2">
              <span className="text-7xl md:text-8xl font-bold">UI</span>
              <span className="text-7xl md:text-8xl font-bold text-purple-500">.</span>
            </div>
            <div className="rotate-90 origin-left text-xs tracking-widest ml-2 -mt-4">BEGINNER&apos;S</div>
          </div>

          <div className="space-y-4">
            <div className="inline-block px-4 py-1 border border-white/20 rounded-full text-xs">EDITION 2022</div>
            <h2 className="text-xl md:text-2xl font-bold">START GUIDE FOR BEGINNER DESIGNERS</h2>
            <p className="text-sm text-gray-400 max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">LET&apos;S START</Button>
            <Button variant="link" className="text-white hover:text-purple-400">
              READ MORE
            </Button>
          </div>

          <div className="flex items-center space-x-8 pt-8 border-t border-white/10">
            <div className="space-y-1">
              <div className="flex items-baseline">
                <span className="text-2xl font-bold">+150</span>
                <span className="text-purple-500 ml-1">+</span>
              </div>
              <p className="text-xs text-gray-400">HAPPY STUDENTS</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-baseline">
                <span className="text-2xl font-bold">+50</span>
                <span className="text-purple-500 ml-1">+</span>
              </div>
              <p className="text-xs text-gray-400">CERTIFIED COURSES</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-baseline">
                <span className="text-2xl font-bold">+1000</span>
                <span className="text-purple-500 ml-1">+</span>
              </div>
              <p className="text-xs text-gray-400">AWARDS RECEIVED</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-600 rounded-full opacity-70 blur-xl"></div>
          <Image
            src="/miles-no-mask_ver_1.png"
            alt="Designer with headphones"
            width={470}
            height={600}
            className="relative z-10 mx-auto"
          />
          <div className="absolute bottom-8 right-8 flex space-x-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-white/20 text-white hover:bg-black/20 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-white/20 text-white hover:bg-black/20 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-black py-16 md:py-24" id="testimonials">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">WHAT</h2>
            <p className="text-sm text-gray-400">USERS THINK</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-white/10">
                  <Image
                    src={`/placeholder.svg?height=96&width=96&text=User ${i}`}
                    alt={`User ${i}`}
                    width={96}
                    height={96}
                    className="object-cover"
                  />
                </div>
                <h3 className="text-sm font-medium mb-1">USER NAME</h3>
                <div className="flex items-center justify-center mb-4">
                  {Array(5)
                    .fill(0)
                    .map((_, j) => (
                      <div key={j} className="w-1 h-1 rounded-full bg-white mx-0.5"></div>
                    ))}
                </div>
                <p className="text-xs text-gray-400 max-w-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                  dolore magna aliqua. Ut enim ad minim veniam.
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-white/20 text-white hover:bg-black/20 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-white/20 text-white hover:bg-black/20 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Image
                src="/Miles_Morales.webp"
                alt="Person with sunglasses"
                width={400}
                height={400}
                className="mx-auto"
              />
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">SUBSCRIBE</h2>
                <p className="text-sm text-purple-400">to our newsletter</p>
              </div>
              <p className="text-xs text-gray-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
              </p>
              <form className="space-y-4">
                <Input
                  type="text"
                  placeholder="NAME"
                  className="bg-transparent border-white/20 focus:border-purple-500 rounded-none"
                />
                <Input
                  type="email"
                  placeholder="EMAIL"
                  className="bg-transparent border-white/20 focus:border-purple-500 rounded-none"
                />
                <Textarea
                  placeholder="MESSAGE"
                  className="bg-transparent border-white/20 focus:border-purple-500 rounded-none"
                />
                <Button className="bg-purple-600 hover:bg-purple-700 w-full">SUBSCRIBE</Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-16 md:py-24 bg-black" id="courses">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-2">FIND</h2>
            <p className="text-sm">Your Course.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="border border-white/10 p-4 space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-white flex items-center justify-center">
                    <span className="text-black text-xs font-bold">{i}</span>
                  </div>
                  <h3 className="text-sm font-medium">COURSE 0{i}</h3>
                </div>
                <p className="text-xs text-gray-400">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
                </p>
                <Button className="bg-purple-600 hover:bg-purple-700 w-full text-xs">LEARN MORE</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-600 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">about</h3>
              <ul className="space-y-2 text-sm">
                <li>History</li>
                <li>Our Team</li>
                <li>Mission Statement</li>
                <li>Terms & Condition</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">What we do</h3>
              <ul className="space-y-2 text-sm">
                <li>News and articles</li>
                <li>Publications</li>
                <li>Take action</li>
                <li>Recommendations</li>
                <li>Help</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Sign Up To Receive Our Newsletter</h3>
              <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="Email"
                  className="bg-transparent border-white focus:border-white rounded-none"
                />
                <div className="space-y-2">
                  <p className="text-sm">Follow us</p>
                  <div className="flex space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border border-white flex items-center justify-center"
                      >
                        <span className="text-xs">{i}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
