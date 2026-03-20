import { Home, Clock, Shield, DollarSign, UserCheck, Stethoscope } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const homeVisitFeatures = [
  {
    icon: UserCheck,
    title: 'Expert Doctors',
    description: 'Experienced physicians visit your home',
  },
  {
    icon: Clock,
    title: 'Flexible Timing',
    description: 'Book appointments at your convenience',
  },
  {
    icon: Shield,
    title: 'Safe & Hygienic',
    description: 'All safety protocols followed',
  },
  {
    icon: DollarSign,
    title: 'Affordable Rates',
    description: 'Transparent pricing with no hidden costs',
  },
];

const homeVisitServices = [
  {
    title: 'General Consultation',
    description: 'Complete medical check-up and diagnosis at home',
    price: '₹500',
  },
  {
    title: 'Senior Citizen Care',
    description: 'Specialized care for elderly patients with regular monitoring',
    price: '₹700',
  },
  {
    title: 'Post-Surgery Care',
    description: 'Follow-up consultations and wound care at home',
    price: '₹800',
  },
  {
    title: 'Chronic Disease Management',
    description: 'Regular monitoring for diabetes, hypertension, etc.',
    price: '₹600',
  },
];

// WhatsApp number for booking
const WHATSAPP_NUMBER = '919876543210';

export function HomeVisit() {
  const handleWhatsAppBooking = (serviceTitle?: string) => {
    const message = serviceTitle
      ? encodeURIComponent(`Hello! I would like to book ${serviceTitle} (Home Visit) at Care Axis Clinic.`)
      : encodeURIComponent('Hello! I would like to book a Home Visit service at Care Axis Clinic.');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#10B981]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#0EA5E9]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center bg-gradient-to-r from-[#10B981] to-[#0EA5E9] text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Home className="mr-2" size={18} />
            Home Visit Services
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Healthcare at Your Doorstep
          </h2>
          <p className="text-lg text-gray-600">
            Experience quality medical care in the comfort and safety of your home
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Image and Features */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl mb-8"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1666887360476-7eaa054d1abd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsJTIwc3RldGhvc2NvcGV8ZW58MXx8fHwxNzczOTA3NTExfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Home Visit Services"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Professional Care at Home</h3>
                <p className="text-sm opacity-90">Available 7 days a week</p>
              </div>
            </motion.div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {homeVisitFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-4 shadow-lg border border-gray-100"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-[#10B981] to-[#0EA5E9] rounded-lg flex items-center justify-center mb-3">
                    <feature.icon className="text-white" size={20} />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">{feature.title}</h4>
                  <p className="text-xs text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Services List */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Available Services</h3>
              <div className="space-y-4">
                {homeVisitServices.map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-[#0EA5E9] transition-colors">
                          {service.title}
                        </h4>
                        <p className="text-gray-600 text-sm">{service.description}</p>
                      </div>
                      <div className="ml-4">
                        <span className="text-2xl font-bold text-[#10B981]">{service.price}</span>
                      </div>
                    </div>
                    <motion.button
                      onClick={() => handleWhatsAppBooking(service.title)}
                      className="w-full bg-gradient-to-r from-[#10B981] to-[#0EA5E9] text-white px-4 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      Book via WhatsApp
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-r from-[#10B981] to-[#0EA5E9] rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl"
        >
          <Stethoscope className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Need Immediate Home Consultation?
          </h3>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Our doctors are available for emergency home visits. Book now via WhatsApp and get instant confirmation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              onClick={() => handleWhatsAppBooking()}
              className="inline-flex items-center justify-center bg-white text-[#10B981] px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300 gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Book Home Visit Now
            </motion.button>
            <motion.a
              href="tel:+919876543210"
              className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Or Call Us Directly
            </motion.a>
          </div>
          <p className="text-sm opacity-80 mt-6">
            Available Monday to Sunday | Emergency services available 24/7
          </p>
        </motion.div>
      </div>
    </section>
  );
}
