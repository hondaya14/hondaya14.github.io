import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Profile | hondaya.co",
  description: "Profile of Yasuhisa Honda",
};

export default function ProfilePage() {
  const filePath = path.join(process.cwd(), "content-master", "profile", "profile-en.md");
  const content = fs.readFileSync(filePath, "utf-8");

  return (
    <div lang="en">
      <PageHero title="Profile" photo="winter-walk" position="lower" />
      <div className="reading-page page-hero-body">
        <div className="prose profile-content">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
        <Link href="/profile/resume" className="profile-resume-link">
          Resume
        </Link>
      </div>
    </div>
  );
}
