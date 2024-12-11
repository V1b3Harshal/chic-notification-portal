import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import TimeAgo from "javascript-time-ago";

type EventCardProps = {
  type: string;
  icon: string;
  date: Date;
  title: string;
  text: string;
  linkTo?: string;
  timeAgo: TimeAgo;
};

export const EventCard = ({ type, icon, date, title, text, linkTo, timeAgo }: EventCardProps) => {
  const content = (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="glass-card p-4 cursor-pointer"
    >
      <div className="flex items-start gap-4">
        <div className="event-icon">
          <Icon icon={icon} className="text-xl" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              {type}
            </span>
            <span className="text-sm text-gray-400 flex items-center gap-1">
              <Icon icon="ph:clock" className="text-base" />
              {timeAgo.format(date)}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-1 truncate">{title}</h3>
          <p className="text-gray-400 line-clamp-2">{text}</p>
        </div>
      </div>
    </motion.div>
  );

  if (linkTo) {
    return <Link to={linkTo}>{content}</Link>;
  }

  return content;
};