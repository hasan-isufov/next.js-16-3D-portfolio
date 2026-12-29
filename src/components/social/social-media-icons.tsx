"use client";

import { useInView } from "framer-motion";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import { SiGithub, SiLinkedin } from "react-icons/si";
import Link from "next/link";
import { useSiteSettings } from "@/contexts/site-settings";

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  const { githubUrl, linkedinUrl } = useSiteSettings();

  const buttons = [
    {
      name: "Github",
      href: githubUrl,
      icon: <SiGithub size={"24"} color={"#fff"} />,
    },
    {
      name: "LinkedIn",
      href: linkedinUrl,
      icon: <SiLinkedin size={"24"} color={"#fff"} />,
    },
  ];

  return (
    <div ref={ref} className="z-10">
      {show &&
        buttons.map((button) => (
          <Link href={button.href} key={button.name} target="_blank">
            <Button variant={"ghost"}>{button.icon}</Button>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
