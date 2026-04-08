"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-950 overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative h-screen w-full flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/gym_hero.png"
            alt="Modern Luxury Gym"
            fill
            className="object-cover opacity-40 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateX: 45 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ perspective: "1000px" }}
          >
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6 drop-shadow-2xl">
              Unleash Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-400 inline-block transform hover:scale-105 transition-transform duration-300">
                Inner Titan
              </span>
            </h1>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-lg md:text-2xl text-slate-300 max-w-2xl mb-10"
          >
            Experience world-class facilities, expert coaching, and a community that pushes you beyond your limits.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="group relative px-8 py-4 bg-primary rounded-full font-bold text-lg overflow-hidden glass border-none hover:shadow-[0_0_30px_rgba(244,63,94,0.5)] transition-all">
              <span className="relative z-10 flex items-center gap-2">
                Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
            </button>
            <button className="px-8 py-4 rounded-full font-bold text-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md">
              View Classes
            </button>
          </motion.div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">Popular <span className="text-primary">Programs</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Choose from our wide variety of classes designed to help you achieve your specific fitness goals.</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { title: "Strength & Conditioning", image: "/workout.png", category: "High Impact" },
              { title: "Mindful Yoga", image: "/yoga.png", category: "Flexibility" },
              { title: "Elite Cardio", image: "/gym_hero.png", category: "Endurance" }
            ].map((cls, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
                className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="absolute inset-0">
                  <Image src={cls.image} alt={cls.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end translate-z-[50px]">
                  <span className="text-primary font-bold text-sm tracking-wider uppercase mb-2 block">{cls.category}</span>
                  <h3 className="text-3xl font-bold mb-3">{cls.title}</h3>
                  <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-300 opacity-0 group-hover:opacity-100">
                    <p className="text-slate-300 text-sm mb-4">Push your limits with our expert-led classes tailored for all levels.</p>
                    <span className="inline-flex items-center text-primary text-sm font-bold uppercase tracking-wider">
                      Learn More <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-slate-900 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">Membership <span className="text-primary">Plans</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Flexible pricing to fit your lifestyle and fitness objectives.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
            {/* Standard Plan */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-950 rounded-3xl p-8 border border-white/5 hover:border-primary/50 transition-colors"
            >
              <h3 className="text-2xl font-bold mb-2">Standard</h3>
              <p className="text-slate-400 text-sm mb-6">Perfect for beginners and casual lifters.</p>
              <div className="mb-8">
                <span className="text-5xl font-black">$49</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-4 mb-8">
                {['Full Gym Access', 'Locker Room Access', '1 Free PT Session', 'Basic App Access'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full font-bold bg-white/5 hover:bg-white/10 transition-colors">Select Plan</button>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-b from-primary/20 to-slate-950 rounded-3xl p-8 border border-primary relative"
            >
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-2">Titan Pro</h3>
              <p className="text-slate-400 text-sm mb-6">For the dedicated athlete looking for more.</p>
              <div className="mb-8">
                <span className="text-5xl font-black">$89</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-4 mb-8">
                {['Unlimited Classes', '24/7 Access', 'Sauna & Spa Access', '4 Premium PT Sessions', 'Full App Features'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full font-bold bg-primary hover:bg-primary-dark transition-colors shadow-[0_0_15px_rgba(244,63,94,0.3)]">Select Plan</button>
            </motion.div>

            {/* Elite Plan */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-slate-950 rounded-3xl p-8 border border-white/5 hover:border-primary/50 transition-colors"
            >
              <h3 className="text-2xl font-bold mb-2">Elite</h3>
              <p className="text-slate-400 text-sm mb-6">The ultimate premium fitness experience.</p>
              <div className="mb-8">
                <span className="text-5xl font-black">$149</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-4 mb-8">
                {['Everything in Pro', 'Unlimited PT Sessions', 'Private Locker', 'Guest Passes (x4/mo)', 'Nutrition Plan'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-primary" /> {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full font-bold bg-white/5 hover:bg-white/10 transition-colors">Select Plan</button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 text-center relative z-10"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase mb-6 drop-shadow-lg">
            Ready to <span className="text-primary italic">Transform?</span>
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Join the Titan community today and start your journey towards a stronger, healthier version of yourself.
          </p>
          <button className="px-10 py-5 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-xl transition-all shadow-[0_0_30px_rgba(244,63,94,0.5)] hover:shadow-[0_0_50px_rgba(244,63,94,0.8)] transform hover:-translate-y-1">
            Claim Your 7-Day Pass
          </button>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
