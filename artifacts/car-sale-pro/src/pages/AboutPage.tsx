import { motion } from "framer-motion";
import { Shield, Award, Users, Star, Car, Clock } from "lucide-react";

const stats = [
  { label: "Cars Sold", value: "2,400+", icon: Car },
  { label: "Happy Customers", value: "1,800+", icon: Users },
  { label: "Years in Business", value: "12+", icon: Clock },
  { label: "5-Star Reviews", value: "950+", icon: Star },
];

const values = [
  {
    icon: Shield,
    title: "Trusted Quality",
    description:
      "Every vehicle undergoes a rigorous 150-point inspection before it hits our lot. We stand behind every car we sell.",
  },
  {
    icon: Award,
    title: "Award-Winning Service",
    description:
      "Recognized 3 years running as the region's top dealership for customer satisfaction and transparency.",
  },
  {
    icon: Users,
    title: "Customer First",
    description:
      "Our team is dedicated to finding the right vehicle for your lifestyle and budget — no pressure, just results.",
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-16">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-primary uppercase mb-4 border border-primary/30 rounded-full px-4 py-1.5">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Built on Trust,<br />
            <span className="text-primary">Driven by Passion</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Car Sale Pro was founded with a simple belief: buying a car should be an exciting experience, not a stressful one. 
            For over 12 years, we've been connecting people with the vehicles of their dreams.
          </p>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-white/10 rounded-2xl p-6 text-center"
            >
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">What We Stand For</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="bg-card border border-white/10 rounded-2xl p-8 hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <value.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team blurb */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-white/10 rounded-3xl p-10"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Meet Our Team</h2>
          <p className="text-muted-foreground leading-relaxed">
            Our team of automotive experts brings decades of combined experience to every interaction. 
            From sales specialists to certified mechanics, everyone at Car Sale Pro is passionate about cars and committed to your satisfaction.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
