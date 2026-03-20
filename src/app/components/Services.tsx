import { Microscope, Heart, Activity, Stethoscope, TestTube, Brain, Home, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    icon: Home,
    title: 'Home Visit Services',
    description: 'Professional healthcare at your doorstep. Our doctors visit your home for consultations and basic diagnostics.',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: UserCheck,
    title: 'Home Visit Consultation',
    description: 'Expert medical consultation in the comfort of your home. Ideal for elderly patients and those with mobility issues.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Microscope,
    title: 'Laboratory Testing',
    description: 'Comprehensive pathology and lab tests with accurate results delivered within 24 hours.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Heart,
    title: 'Cardiology Services',
    description: 'Advanced cardiac care with ECG, echo, and stress tests for complete heart health monitoring.',
    gradient: 'from-red-500 to-pink-500',
  },
  {
    icon: Activity,
    title: 'Health Checkups',
    description: 'Complete preventive health packages designed for all age groups and lifestyles.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: TestTube,
    title: 'Blood Tests',
    description: 'Complete blood count, lipid profile, thyroid tests, and more with quick results.',
    gradient: 'from-purple-500 to-violet-500',
  },
  {
    icon: Stethoscope,
    title: 'General Consultation',
    description: 'Expert medical consultation from experienced physicians for all health concerns.',
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    icon: Brain,
    title: 'Imaging & Radiology',
    description: 'Digital X-Ray, ultrasound, and advanced imaging services with state-of-the-art equipment.',
    gradient: 'from-indigo-500 to-blue-500',
  },
];

// WhatsApp number for booking
const WHATSAPP_NUMBER = '919876543210';

export function Services() {
  const handleWhatsAppBooking = (serviceName: string) => {
    const message = encodeURIComponent(`Hello! I would like to book ${serviceName} at Care Axis Clinic.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[#0EA5E9] font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Comprehensive Healthcare Solutions
          </h2>
          <p className="text-lg text-gray-600">
            Advanced medical services delivered with care, precision, and cutting-edge technology
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/5 to-[#10B981]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon */}
              <div className="relative">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <service.icon className="w-full h-full text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0EA5E9] transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <div className="mt-4 flex items-center text-[#0EA5E9] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm">Learn More</span>
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center bg-gradient-to-r from-[#0EA5E9] to-[#10B981] text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Schedule an Appointment
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}