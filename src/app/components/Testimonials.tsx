import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const testimonials = [
  {
    name: 'Meera Patel',
    role: 'Patient',
    image: 'https://images.unsplash.com/photo-1635919369557-abd7a91ed520?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBhdGllbnQlMjBoZWFsdGhjYXJlJTIwc2F0aXNmaWVkfGVufDF8fHx8MTc3MzkwNzUxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    feedback: 'Exceptional service and care! The staff was incredibly professional and the reports were delivered on time. I highly recommend Care Axis Clinic for all diagnostic needs.',
    rating: 5,
  },
  {
    name: 'Anjali Deshmukh',
    role: 'Patient',
    image: 'https://images.unsplash.com/photo-1708461859488-2a0c081ff826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBhdGllbnQlMjB0ZXN0aW1vbmlhbCUyMGhlYWx0aGNhcmV8ZW58MXx8fHwxNzczOTA3NTEyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    feedback: 'The doctors here are extremely knowledgeable and caring. I felt comfortable throughout my visit and the facilities are top-notch. Great experience overall!',
    rating: 5,
  },
  {
    name: 'Ramesh Iyer',
    role: 'Patient',
    image: 'https://images.unsplash.com/photo-1758691461888-b74515208d7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5pb3IlMjBtYW4lMjBwYXRpZW50JTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3NzM5MDc1MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    feedback: 'I have been coming to Care Axis Clinic for years now. Their consistent quality and attention to detail make them the best healthcare provider in the area.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #10B981 1px, transparent 1px)',
          backgroundSize: '40px 40px',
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
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-lg text-gray-600">
            Real stories from real patients who trust us with their healthcare needs
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote size={64} className="text-[#0EA5E9]" />
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="text-[#F59E0B] fill-current"
                    />
                  ))}
                </div>

                {/* Feedback */}
                <p className="text-gray-700 leading-relaxed mb-6 flex-grow relative z-10">
                  "{testimonial.feedback}"
                </p>

                {/* Patient Info */}
                <div className="flex items-center space-x-4 pt-6 border-t border-gray-200">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative"
                  >
                    <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#0EA5E9]/20">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Verified Badge */}
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#10B981] rounded-full flex items-center justify-center ring-2 ring-white">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </motion.div>
                  
                  <div>
                    <h4 className="font-bold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                {/* Bottom Gradient Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0EA5E9] to-[#10B981] rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-[#0EA5E9] to-[#10B981] rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} className="text-[#F59E0B] fill-current" />
            ))}
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Rated 5.0 by 500+ Patients
          </h3>
          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
            Join thousands of satisfied patients who have experienced exceptional healthcare at Care Axis Clinic
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#contact"
              className="inline-flex items-center justify-center bg-white text-[#0EA5E9] px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Your Appointment
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
