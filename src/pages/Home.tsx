import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Flame, Thermometer, Brain, User, ArrowRight, Github } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export default function Home() {
  const features = [
    {
      icon: Flame,
      title: 'Fire Detection',
      description: 'Real-time fire monitoring with instant alerts',
      color: 'text-orange-500'
    },
    {
      icon: Thermometer,
      title: 'Temperature & Gas Alerts',
      description: 'Continuous environmental monitoring and threshold alerts',
      color: 'text-green-500'
    },
    {
      icon: Brain,
      title: 'AI Danger Prediction',
      description: 'Machine learning models predict safety hazards before they occur',
      color: 'text-purple-500'
    },
    {
      icon: User,
      title: 'Worker Face Verification',
      description: 'AI-powered attendance and access control system',
      color: 'text-blue-500'
    }
  ];

  const techStack = [
    'Python',
    'OpenCV',
    'Flask',
    'React',
    'TailwindCSS',
    'scikit-learn',
    'MongoDB'
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-gray-950 to-orange-500/10" />
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-green-500/30 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight
              }}
              animate={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-block px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
              <span className="text-green-500">by MidNight Compilers</span>
            </div>
            <h1 className="mb-6 text-5xl md:text-7xl bg-gradient-to-r from-green-400 via-green-500 to-orange-500 bg-clip-text text-transparent">
              SafeSmart
            </h1>
            <p className="mb-4 text-2xl md:text-4xl">
              AI-Powered Safety Monitoring
            </p>
            <p className="mb-12 text-xl md:text-2xl text-gray-400">
              for Smart Industries
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/dashboard">
                <Button className="bg-green-500 hover:bg-green-600 text-black px-8 py-6 text-lg">
                  View Dashboard
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-500/10 px-8 py-6 text-lg">
                  Login
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-green-500/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-green-500 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="mb-4 text-4xl">Core Features</h2>
            <p className="text-gray-400 text-xl">Advanced AI-powered safety solutions for modern workplaces</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gray-800/50 border-gray-700 p-6 hover:border-green-500/50 transition-colors h-full">
                  <feature.icon className={`w-12 h-12 mb-4 ${feature.color}`} />
                  <h3 className="mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="mb-8 text-4xl">About SafeSmart</h2>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                SafeSmart revolutionizes workplace safety by combining IoT sensors with advanced machine learning algorithms. 
                Our platform continuously monitors environmental conditions, detects potential hazards, and predicts dangerous 
                situations before they occur.
              </p>
              <p>
                Through real-time data analysis and AI-powered face recognition, SafeSmart ensures that only authorized 
                personnel access restricted areas while maintaining comprehensive attendance logs. Our predictive models 
                analyze patterns in temperature, gas levels, and other environmental factors to provide early warnings 
                and prevent accidents.
              </p>
              <p className="text-green-500">
                Built by MidNight Compilers, SafeSmart is designed to make industrial workplaces safer, smarter, and more efficient.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="mb-12 text-4xl">Technology Stack</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="px-6 py-3 bg-gray-800 border border-gray-700 rounded-lg hover:border-green-500/50 transition-colors"
                >
                  {tech}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="mb-2 text-2xl bg-gradient-to-r from-green-400 to-orange-500 bg-clip-text text-transparent">
                SafeSmart
              </h3>
              <p className="text-gray-400">by MidNight Compilers</p>
            </div>
            
            <div className="flex gap-6 items-center">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition-colors"
              >
                <Github className="w-5 h-5" />
                GitHub
              </a>
            </div>
          </div>
          
          <div className="mt-8 text-center text-gray-500">
            <p>&copy; 2025 SafeSmart. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
