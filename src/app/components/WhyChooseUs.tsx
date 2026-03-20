import { Users, Clock, Award, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    icon: Users,
    title: 'Experienced Staff',
    description: 'Highly qualified medical professionals with decades of combined expertise',
    color: 'from-[#0EA5E9] to-[#0284C7]',
  },
  {
    icon: Clock,
    title: 'Fast Reports',
    description: 'Quick turnaround time with accurate results delivered within 24 hours',
    color: 'from-[#10B981] to-[#059669]',
  },
  {
    icon: Award,
    title: 'Trusted Service',
    description: 'Certified and accredited healthcare services with proven track record',
    color: 'from-[#F59E0B] to-[#D97706]',
  },
  {
    icon: Zap,
    title: 'Advanced Equipment',
    description: 'State-of-the-art medical technology for precise diagnostics',
    color: 'from-[#8B5CF6] to-[#7C3AED]',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#0EA5E9]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#10B981]/5 rounded-full blur-3xl" />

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
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Excellence in Healthcare
          </h2>
          <p className="text-lg text-gray-600">
            We combine expertise, technology, and compassion to deliver exceptional care
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-gray-100">
                {/* Icon Container */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} p-4 mb-6 shadow-lg`}
                >
                  <feature.icon className="w-full h-full text-white" />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect - Bottom Gradient Line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-[#0EA5E9] to-[#10B981] rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Trusted by Thousands of Patients
          </h3>
          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
            Join our family of satisfied patients who trust us for their healthcare needs
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center bg-white text-[#0EA5E9] px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
