import { Card } from '../ui/card';
import { Brain, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface PredictionWidgetProps {
  prediction: 'safe' | 'danger';
  confidence: number;
  factors?: string[];
}

export default function PredictionWidget({ prediction, confidence, factors = [] }: PredictionWidgetProps) {
  const isDanger = prediction === 'danger';

  return (
    <Card className={`bg-gray-800/50 border-2 ${
      isDanger ? 'border-red-500 bg-red-500/10' : 'border-green-500 bg-green-500/10'
    } p-6`}>
      <div className="flex items-center gap-3 mb-4">
        <Brain className={isDanger ? 'text-red-500' : 'text-green-500'} />
        <h3>AI Danger Prediction</h3>
      </div>

      <div className="text-center py-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="flex justify-center mb-4"
        >
          {isDanger ? (
            <AlertTriangle className="w-16 h-16 text-red-500" />
          ) : (
            <CheckCircle className="w-16 h-16 text-green-500" />
          )}
        </motion.div>

        <p className={`text-3xl mb-2 ${isDanger ? 'text-red-500' : 'text-green-500'}`}>
          {isDanger ? 'DANGER DETECTED' : 'SAFE'}
        </p>
        <p className="text-gray-400 mb-4">
          Confidence: {confidence}%
        </p>

        {factors.length > 0 && (
          <div className="mt-6 text-left">
            <p className="text-gray-400 mb-2">Contributing Factors:</p>
            <ul className="space-y-1">
              {factors.map((factor, index) => (
                <li key={index} className="text-sm text-gray-500 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${isDanger ? 'bg-red-500' : 'bg-green-500'}`} />
                  {factor}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Card>
  );
}
