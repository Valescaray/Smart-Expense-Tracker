import { motion } from "framer-motion";
import { PieChart, TrendingUp, Bell, Target, Zap, Shield } from "lucide-react";

const features = [
  {
    icon: PieChart,
    title: "Smart Categorization",
    description: "Automatically categorize your expenses with AI-powered insights and custom tags.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: TrendingUp,
    title: "Real-time Analytics",
    description: "Visualize your spending patterns with beautiful charts and detailed reports.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Bell,
    title: "Budget Alerts",
    description: "Get notified when you're approaching your budget limits to stay on track.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Target,
    title: "Financial Goals",
    description: "Set and track your savings goals with progress indicators and milestones.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Zap,
    title: "Quick Entry",
    description: "Add expenses in seconds with our streamlined interface and smart suggestions.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your financial data is encrypted and protected with bank-level security.",
    color: "from-indigo-500 to-purple-500",
  },
];

function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Why Choose Expensify?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to take control of your finances in one beautiful app
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="text-white" size={28} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;