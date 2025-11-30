"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Shield, BookOpen, TrendingUp, Lock, Zap, Users, ArrowRight } from "lucide-react"

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "On-Chain Protection",
      description: "Register your content as an IP asset on Story Protocol blockchain",
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "License Control",
      description: "Define commercial rights, royalties, and remix permissions",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Monetize Content",
      description: "Earn royalties when others purchase licensing rights",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Publishing",
      description: "Upload, register, and publish to the community in minutes",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Rich Editing",
      description: "Professional editor with formatting, media, and PDF support",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Creator Community",
      description: "Browse, discover, and license content from creators worldwide",
    },
  ]

  const steps = [
    {
      number: "01",
      title: "Create",
      description: "Write or upload your content using our rich editor",
    },
    {
      number: "02",
      title: "Protect",
      description: "Register on Story Protocol to secure IP rights",
    },
    {
      number: "03",
      title: "Publish",
      description: "Set licensing rules and share with the community",
    },
    {
      number: "04",
      title: "Earn",
      description: "Get royalties from license purchases",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">IPNotes</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <Link href="/explore">
              <Button variant="ghost">Explore</Button>
            </Link>
            <Link href="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">Get Started</Button>
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32"
      >
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="text-center space-y-8">
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full">
              <p className="text-sm font-semibold text-secondary">Your Ideas, Protected Forever</p>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Protect Your Content
              <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                With On-Chain IP
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Register blogs, notes, and research as IP assets. Define licensing rules and earn royalties from your
              work.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/signup">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 w-full">
                Start Creating <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/explore">
              <Button size="lg" variant="outline" className="w-full bg-transparent">
                Browse Community
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Stats Section */}
      <section className="border-y border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: "IP Assets Protected", value: "5K+" },
            { label: "Creators Earning", value: "2K+" },
            { label: "Licenses Sold", value: "15K+" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
              <p className="text-muted-foreground mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold">Why Choose IPNotes?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to protect, publish, and profit from your content
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="group p-6 rounded-xl bg-card border border-border/60 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-4">
                {feature.icon}
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Process Steps */}
      <section className="border-y border-border/40 bg-gradient-to-r from-primary/5 to-secondary/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Four simple steps to protect and monetize your content
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-6 relative"
          >
            {steps.map((step, i) => (
              <motion.div key={i} variants={itemVariants} className="relative">
                <div className="bg-card border-2 border-primary/30 rounded-xl p-8 text-center hover:border-primary transition-colors">
                  <div className="text-4xl font-bold text-primary/60 mb-2">{step.number}</div>
                  <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/20" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-12 text-center space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-4xl font-bold">Ready to Protect Your IP?</h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Join thousands of creators protecting their content with Story Protocol
            </p>
          </div>
          <Link href="/signup">
            <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
              Create Your First IP Asset <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-bold">IPNotes</span>
              </div>
              <p className="text-sm text-muted-foreground">Protect your ideas with on-chain IP registration</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/create" className="hover:text-foreground transition">
                    Create
                  </Link>
                </li>
                <li>
                  <Link href="/explore" className="hover:text-foreground transition">
                    Explore
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Learn</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition">
                    Docs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 IPNotes. All rights reserved. Powered by Story Protocol.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
