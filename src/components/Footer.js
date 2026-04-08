import { Dumbbell, Globe, Mail, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          <div className="md:col-span-1">
            <Link href="#home" className="flex items-center gap-2 mb-6">
              <Dumbbell className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold tracking-tighter">TITAN</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Empowering your fitness journey with state-of-the-art equipment, expert trainers, and a community that pushes you to be your best.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-900 border border-white/5 text-slate-400 hover:text-primary hover:border-primary transition-all">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-900 border border-white/5 text-slate-400 hover:text-primary hover:border-primary transition-all">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-900 border border-white/5 text-slate-400 hover:text-primary hover:border-primary transition-all">
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'Classes', 'Trainers', 'Pricing', 'Schedule'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-primary text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Programs</h3>
            <ul className="space-y-4">
              {['Weightlifting', 'Cardio Blast', 'Yoga & Pilate', 'CrossFit', 'Personal Training'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Working Hours</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Mon - Fri:</span>
                <span className="text-white font-medium">5:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Saturday:</span>
                <span className="text-white font-medium">6:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span>Sunday:</span>
                <span className="text-white font-medium">7:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} TITAN Fitness Club. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
