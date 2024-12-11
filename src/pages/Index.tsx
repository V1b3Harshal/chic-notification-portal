import { motion } from "framer-motion";
import TimeAgo from "javascript-time-ago";
import en from "javascript-time-ago/locale/en";
import { EventCard } from "@/components/EventCard";

// Register the English locale
TimeAgo.addLocale(en);

type Event = {
  type: string;
  icon: string;
  date: Date;
  title: string;
  text: string;
  linkTo?: string;
};

type Props = {
  events: Event[];
};

export default function Index({ events }: Props) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const timeAgo = new TimeAgo("en-US");

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-hover">
            Welcome Back
          </h1>
          <p className="text-gray-400 mt-2">
            Here's what's happening in your workspace
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative space-y-4"
        >
          <div className="timeline-connector" />
          {events.map((event, index) => (
            <motion.div key={index} variants={item}>
              <EventCard {...event} timeAgo={timeAgo} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}