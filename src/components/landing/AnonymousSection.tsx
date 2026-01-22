import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { EyeOff, User, Image, Share2, MessageSquare, Lock } from 'lucide-react';

export function AnonymousSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const notNeeded = [
    { icon: User, text: "Your real name" },
    { icon: Image, text: "A profile picture" },
    { icon: Share2, text: "Social media" },
    { icon: MessageSquare, text: "Public posts" },
  ];

  return (
    <section ref={ref} className="py-24 px-6 bg-card/50">
      <div className="max-w-2xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
            <EyeOff className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-foreground">
            100% Anonymous Commitment
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center text-foreground"
        >
          You do NOT need:
        </motion.p>

        <div className="grid grid-cols-2 gap-3">
          {notNeeded.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
              className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border/50"
            >
              <item.icon className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-foreground line-through opacity-60">{item.text}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-center space-y-4 pt-4"
        >
          <p className="text-muted-foreground">
            We don't want to know who you are.<br />
            <span className="text-foreground font-medium">Only that you are serious.</span>
          </p>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm">
            <Lock className="w-4 h-4" />
            <span>Your commitment is private. Your progress is protected.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
