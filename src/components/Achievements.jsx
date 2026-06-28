"use client";

import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "./hoc";
import { achievements } from "../constants/constants";
import { fadeIn, textVariant } from "../utils/motion";

const AchievementCard = ({
  index,
  title,
  subtitle,
  organization,
  date,
  image,
}) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt
        tiltMaxAngleX={10}
        tiltMaxAngleY={10}
        scale={1.02}
        transitionSpeed={450}
        className="w-full"
      >
        <div className="w-full bg-gradient-to-br from-[#d4af37] to-[#aa7c11] p-[3px] rounded-[20px] shadow-card">
          <div className="bg-tertiary rounded-[20px] py-5 px-6 min-h-[280px] flex justify-evenly items-center flex-col relative overflow-hidden border-4 border-black/50">
            {/* Inner frame styling */}
            <div className="absolute inset-2 border-2 border-dashed border-[#d4af37]/30 rounded-[12px] pointer-events-none" />
            
            {image ? (
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover rounded-[10px]"
              />
            ) : (
              <div className="text-center z-10 w-full">
                <p className="text-[#d4af37] font-bold text-[14px] uppercase tracking-wider mb-2">
                  Certificate
                </p>
                <h3 className="text-white font-bold text-[20px] mb-2">
                  {title}
                </h3>
                <p className="text-secondary text-[14px] font-medium mb-4">
                  {subtitle}
                </p>
                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent my-3" />
                <p className="text-white text-[12px] uppercase tracking-widest mt-2">
                  {organization}
                </p>
                <p className="text-gray-400 text-[12px] mt-1 italic">
                  {date}
                </p>
              </div>
            )}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Achievements = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText}`}>Milestones and Awards</p>
        <h2 className={`${styles.sectionHeadText}`}>Achievements.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Here are my certifications and achievements that validate my skills, dedication, and active participation in various technical programs and events.
        </motion.p>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {achievements.map((achievement, index) => (
          <AchievementCard
            key={`achievement-${index}`}
            index={index}
            {...achievement}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Achievements, "achievements");
