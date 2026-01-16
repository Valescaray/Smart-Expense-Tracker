import { motion } from "framer-motion";
import { Check } from "lucide-react";

const highlights = [
  "Track unlimited expenses",
  "Create custom budgets",
  "Export detailed reports",
  "Multi-currency support",
  "Recurring transactions",
  "Cloud sync across devices",
];

function Showcase() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1580983559367-0dc2f8934365?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxkYXNoYm9hcmQlMjBsYXB0b3AlMjBpbnRlcmZhY2UlMjBhbmFseXRpY3MlMjBjaGFydHN8ZW58MHwwfHx8MTc2MTMxNDcxMXww&ixlib=rb-4.1.0&q=85"
                alt="Person using expense tracker dashboard - ThisisEngineering on Unsplash"
                className="w-full h-auto"
                style={{ width: "600px", height: "auto" }}
              />
            </div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 max-w-xs"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Check className="text-green-600" size={20} />
                </div>
                <div>
                  <div className="text-sm text-gray-600">This Month</div>
                  <div className="text-xl font-bold text-gray-900">$2,450</div>
                </div>
              </div>
              <div className="text-sm text-green-600 font-semibold">
                15% under budget
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Powerful Features for Complete Control
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Expensify gives you all the tools you need to manage your finances
              effectively. From simple expense tracking to detailed analytics,
              we&apos;ve got you covered.
            </p>

            {/* Highlights List */}
            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="text-primary" size={16} />
                  </div>
                  <span className="text-gray-700 font-medium">{highlight}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Showcase;