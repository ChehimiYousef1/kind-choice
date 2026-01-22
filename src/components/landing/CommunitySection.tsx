import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users, UserX, MessageCircleOff, Scale, Trophy, Eye, TrendingUp } from 'lucide-react';

export function CommunitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const noItems = [
    { icon: UserX, text: "No usernames" },
    { icon: Users, text: "No followers" },
    { icon: MessageCircleOff, text: "No messages" },
    { icon: Scale, text: "No comparison" },
  ];

  const yesItems = [
    { icon: Trophy, text: "Shared milestones" },
    { icon: Eye, text: "Silent accountability" },
    { icon: TrendingUp, text: "Collective progress" },
  ];

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <h2 className="text-3xl font-bold text-foreground">
            Community Without Identity
          </h2>
          <p className="text-xl text-muted-foreground">
            You are not alone — but you are <span className="text-foreground">invisible</span>.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-6">
          {/* No column */}
          <div className="space-y-3">
            {noItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/50"
              >
                <item.icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{item.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Yes column */}
          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-sm text-foreground font-medium mb-2"
            >
              Only:
            </motion.p>
            {yesItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-sage/10 border border-sage/20"
              >
                <item.icon className="w-4 h-4 text-sage-foreground" />
                <span className="text-sm text-foreground">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center text-muted-foreground pt-4"
        >
          No ego. No shame. No judgment.
        </motion.p>
      </div>
    </section>
  );
}
