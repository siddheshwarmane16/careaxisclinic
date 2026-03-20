import { Calendar, Users, TestTube2, Headphones } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

const stats = [
  {
    icon: Calendar,
    value: 10,
    suffix: '+',
    label: 'Years Experience',
    color: 'from-[#0EA5E9] to-[#0284C7]',
  },
  {
    icon: Users,
    value: 5000,
    suffix: '+',
    label: 'Happy Patients',
    color: 'from-[#10B981] to-[#059669]',
  },
  {
    icon: TestTube2,
    value: 100,
    suffix: '+',
    label: 'Tests Available',
    color: 'from-[#F59E0B] to-[#D97706]',
  },
  {
    icon: Headphones,
    value: 24,
    suffix: '/7',
    label: 'Support',
    color: 'from-[#8B5CF6] to-[#7C3AED]',
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={elementRef}>
      <span className="text-5xl md:text-6xl font-bold">
        {count}
        {suffix}
      </span>
    </div>
  );
}

export function Statistics() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #0EA5E9 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[#0EA5E9] font-semibold text-sm uppercase tracking-wider">
            Our Achievements
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Numbers That Speak for Themselves
          </h2>
          <p className="text-lg text-gray-600">
            Delivering excellence and building trust through consistent quality care
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center border border-gray-100 h-full">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="inline-block mb-4"
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${stat.color} p-4 mx-auto shadow-lg`}>
                    <stat.icon className="w-full h-full text-white" />
                  </div>
                </motion.div>

                {/* Number */}
                <div className={`bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <p className="text-gray-600 font-semibold">
                  {stat.label}
                </p>

                {/* Bottom Gradient Line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color} rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 relative rounded-3xl overflow-hidden shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1766299892549-b56b257d1ddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZGlhZ25vc3RpYyUyMGVxdWlwbWVudCUyMGhvc3BpdGFsfGVufDF8fHx8MTc3MzkwNzUwOXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Medical Equipment"
            className="w-full h-80 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              State-of-the-Art Medical Technology
            </h3>
            <p className="text-lg opacity-90">
              Advanced equipment ensuring accurate diagnostics and superior patient care
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
