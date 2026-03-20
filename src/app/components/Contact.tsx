import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'motion/react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Location',
    details: ['Care Axis Clinic', 'Hinjewadi Phase 2', 'Pune, Maharashtra 411057'],
    color: 'from-[#0EA5E9] to-[#0284C7]',
  },
  {
    icon: Phone,
    title: 'Phone Number',
    details: ['+91 98765 43210', '+91 87654 32109'],
    color: 'from-[#10B981] to-[#059669]',
  },
  {
    icon: Mail,
    title: 'Email Address',
    details: ['info@careaxisclinic.com', 'support@careaxisclinic.com'],
    color: 'from-[#F59E0B] to-[#D97706]',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Mon - Sat: 8:00 AM - 8:00 PM', 'Sunday: 9:00 AM - 2:00 PM'],
    color: 'from-[#8B5CF6] to-[#7C3AED]',
  },
];

// WhatsApp number (replace with actual number)
const WHATSAPP_NUMBER = '919876543210'; // Format: country code + number without + or spaces

export function Contact() {
  const handleWhatsAppBooking = () => {
    const message = encodeURIComponent('Hello! I would like to book an appointment at Care Axis Clinic.');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#0EA5E9]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#10B981]/5 rounded-full blur-3xl" />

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
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-4">
            Contact Information
          </h2>
          <p className="text-lg text-gray-600">
            We're here to help. Reach out to us through any of the following channels
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-gray-100">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} p-3 mb-4 shadow-lg`}
                >
                  <info.icon className="w-full h-full text-white" />
                </motion.div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {info.title}
                </h3>

                {/* Details */}
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm leading-relaxed">
                      {detail}
                    </p>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div className={`mt-4 h-1 bg-gradient-to-r ${info.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Map & Form Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gray-200 rounded-2xl overflow-hidden shadow-lg h-96 lg:h-auto min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.234567890123!2d73.7403!3d18.5912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDM1JzI4LjMiTiA3M8KwNDQnMjUuMSJF!5e0!3m2!1sen!2sin!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
              title="Care Axis Clinic Location"
            />
          </motion.div>

          {/* CTA Card with WhatsApp */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#0EA5E9] to-[#10B981] rounded-2xl p-8 md:p-10 shadow-2xl text-white flex flex-col justify-center"
          >
            <h3 className="text-3xl font-bold mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-lg opacity-90 mb-8">
              Book your appointment today via WhatsApp and experience exceptional healthcare. Our team is ready to assist you with all your medical needs.
            </p>

            <div className="space-y-4">
              <motion.button
                onClick={handleWhatsAppBooking}
                className="block w-full bg-white text-[#10B981] px-6 py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 text-center flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Book via WhatsApp
              </motion.button>

              <motion.a
                href="tel:+919876543210"
                className="block w-full bg-white/10 backdrop-blur-sm border-2 border-white text-white px-6 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 text-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Phone className="inline-block mr-2 mb-1" size={20} />
                Call Us Now
              </motion.a>

              <motion.a
                href="mailto:info@careaxisclinic.com"
                className="block w-full bg-white/10 backdrop-blur-sm border-2 border-white text-white px-6 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 text-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Mail className="inline-block mr-2 mb-1" size={20} />
                Send Email
              </motion.a>
            </div>

            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-sm opacity-90">
                <strong>Emergency Services:</strong> Available 24/7
              </p>
              <p className="text-sm opacity-90 mt-2">
                For urgent medical attention, please call our emergency hotline.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}