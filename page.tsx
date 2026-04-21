import { Sparkles, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ServiceCard } from "@/components/service-card"
import { FeaturesSection } from "@/components/features-section"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const services = [
  {
    title: "Uy ishlari",
    description: "Idish yuvish, chang artish, tozalash",
    iconName: "home" as const,
    href: "/house-chores",
  },
  {
    title: "Dezinfeksiya",
    description: "Xonalar va ofislarni dezinfeksiya qilish",
    iconName: "sparkles" as const,
    href: "/disinfection",
  },
  {
    title: "Bog'dorchilik",
    description: "Ko'chat ekish, gullarni parvarish qilish",
    iconName: "flower" as const,
    href: "/gardening",
  },
  {
    title: "Tashqi tozalash",
    description: "Hovli va ko'cha tozalash xizmatlari",
    iconName: "tree" as const,
    href: "/outdoor-cleaning",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-secondary/60 via-background to-background py-20 md:py-28">
          {/* Decorative circles */}
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-secondary blur-3xl" />
          
          <div className="container relative mx-auto px-4 text-center">
            <div className="mx-auto max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
                <Sparkles className="h-4 w-4" />
                Professional tozalash xizmatlari
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
                Uyingiz uchun{" "}
                <span className="text-primary">professional</span>{" "}
                xizmatlar
              </h1>
              <p className="mt-6 text-lg text-muted-foreground md:text-xl text-pretty leading-relaxed">
                Tozalash, dezinfeksiya, bog&apos;dorchilik va tashqi tozalash xizmatlari - 
                bir necha bosqichda buyurtma bering va tinch yashang.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="h-14 rounded-2xl px-8 text-base shadow-lg shadow-primary/30">
                  <Link href="#services">
                    Xizmatlarni ko&apos;rish
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 rounded-2xl px-8 text-base border-2">
                  <Link href="/auth?mode=register">
                    Ro&apos;yxatdan o&apos;tish
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <FeaturesSection />

        {/* Services Section */}
        <section id="services" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="mb-14 text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                Bizning xizmatlar
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Kerakli xizmatni tanlang va hoziroq buyurtma bering
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <ServiceCard
                  key={service.title}
                  title={service.title}
                  description={service.description}
                  iconName={service.iconName}
                  href={service.href}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-primary to-accent py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl text-balance">
              Hoziroq buyurtma bering
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/90 md:text-lg text-pretty">
              Birinchi buyurtmangizda 10% chegirma. Ro&apos;yxatdan o&apos;ting va 
              professional xizmatlardan foydalaning.
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="mt-10 h-14 rounded-2xl px-8 text-base shadow-lg"
            >
              <Link href="/auth?mode=register">
                Boshlash
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
