import type { Metadata } from "next";
import LegalDocument from "../legal/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy | Netaprep",
  description:
    "Learn how Netaprep collects, uses, stores, and shares information when you use our services.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections = [
  {
    heading: "1. Information We Collect",
    paragraphs: [
      "When you create or access a Netaprep account, we may receive and store information such as your name, email address, account identifier, profile information, and authentication-related identifiers. You can sign in using Google or Apple. We receive information made available through the sign-in provider, which may include your name and email address. Apple may provide a private relay email address if you choose that option.",
      "Your profile may include a nickname, real-name display preference, profile image, and privacy preferences for showing followers and following. You can choose whether your community display name uses your nickname or real name.",
    ],
  },
  {
    heading: "2. Learning and Usage Information",
    paragraphs: [
      "We store learning activity needed to operate and improve Netaprep's educational features. This may include questions viewed or attempted, correct and incorrect answers, timestamps, subject categories, question progress, scores, and calculated accuracy or progress statistics.",
      "We use this information to show your progress, operate learning features, and support relevant recommendations. Game features may also store game progress, results, and virtual credits associated with your account.",
    ],
  },
  {
    heading: "3. Community Content and Social Features",
    paragraphs: [
      "If you use community features, we process information you submit, such as posts, comments, replies, tags, votes, and related activity. This content is associated with your account internally and may be displayed with your selected community display name. Other users may be able to view content you post and interact with it.",
      "Community features may also process follow relationships, profile-question responses, feed activity, and notifications.",
    ],
  },
  {
    heading: "4. Private Messages and Blocking",
    paragraphs: [
      "Private messages are stored on our servers so that conversations, message history, unread counts, editing, and delivery notifications can work across sessions and devices. Messages are associated with the participating account identifiers and are available to the conversation participants.",
      "We do not describe this service as end-to-end encrypted. You can use available blocking controls to prevent another account from contacting you through supported messaging features.",
    ],
  },
  {
    heading: "5. Job Applications and Employer Sharing",
    paragraphs: [
      "When you submit a job application, we process the information you provide, which may include your name, email address, location, availability, certifications, willingness to travel, overtime or relocation preferences, background-check response, work experience, and position interests. We also associate the application with the relevant job listing and employer.",
      "Applications approved for employer review may be made available to the employer that posted the job. This may include application information and learning-performance statistics, such as questions attempted, correct and incorrect answers, accuracy, and subject-level results. We use this information for recruitment and hiring-related purposes. Submitting an application does not guarantee employment.",
    ],
  },
  {
    heading: "6. Profile Images and Image Hosting",
    paragraphs: [
      "If you choose to upload a profile image, the selected image is processed and stored using Cloudinary, our image-hosting service. The resulting profile image may be displayed to other users in profile and community features.",
      "You can replace or remove your profile image using the available app controls. We request deletion of the stored image when you remove it or replace it, although deletion by a service provider may not be instantaneous.",
    ],
  },
  {
    heading: "7. Notifications and Device Information",
    paragraphs: [
      "If you grant notification permission, the app may register an Expo push notification token and platform information, such as whether you use iOS or Android. We associate this token with your account to deliver supported notifications, including messaging and community notifications.",
      "You can manage notification permissions through your device settings. We disable or remove the registered device association when you sign out or delete your account, as applicable.",
    ],
  },
  {
    heading: "8. Purchases and Transaction Information",
    paragraphs: [
      "When you make an in-app purchase, Apple processes the payment through its App Store payment system. Netaprep receives and stores information needed to verify purchases and provide the purchased access or game credits. This may include transaction identifiers, product identifiers, account association, purchase date, verification date, store, environment, purchase status, and related entitlement information.",
      "Netaprep does not need to receive your full payment-card number to verify an Apple in-app purchase. Payment processes on the Netaprep website, if offered, may be separate from purchases made in the mobile app.",
    ],
  },
  {
    heading: "9. IP Addresses and Security Information",
    paragraphs: [
      "We may process your IP address and related technical or security information when you sign in or use protected services. This information may be used for authentication, account security, rate limiting, abuse prevention, troubleshooting, and fraud prevention.",
      "Administrative security records may be retained for security and audit purposes, with direct account identifiers removed when an account is deleted where our systems support that process.",
    ],
  },
  {
    heading: "10. How We Use Information",
    paragraphs: [
      "We use information to provide and maintain accounts; authenticate users; operate learning, community, messaging, game, and job features; display progress; process and verify purchases; send requested notifications; respond to support requests; protect users and the service; prevent fraud, abuse, and unauthorized access; and comply with applicable legal obligations.",
    ],
  },
  {
    heading: "11. When Information Is Shared",
    paragraphs: [
      "We share information when needed to provide the service, including with Google or Apple for sign-in, Apple for in-app purchases, Cloudinary for profile-image hosting, and Expo-related services for push notifications.",
      "Job application information and associated learning statistics may be shared with the employer responsible for a job listing when the application is approved for employer review. Private message content is available to the participants in that conversation.",
      "We may also disclose information when required by law or when reasonably necessary to protect users, our rights, or the security of Netaprep. We do not sell personal information.",
    ],
  },
  {
    heading: "12. Reporting and Safety",
    paragraphs: [
      "Netaprep provides tools that allow users to report inappropriate behavior, accounts, messages, and other content. When you submit a report, we may process information such as your account identifier, the reported account or content, the reason for the report, any additional details you provide, and the date and time of submission.",
      "Reports are stored and used to review safety concerns, investigate potential violations, and enforce our Terms of Use. We may retain report information as reasonably necessary for safety, moderation, security, and enforcement purposes.",
    ],
  },
  {
    heading: "13. Data Retention",
    paragraphs: [
      "We retain information for as long as reasonably necessary to provide the service, fulfill the purposes described in this policy, resolve disputes, enforce our agreements, meet legal obligations, and protect the service.",
      "Retention periods may differ depending on the type of information and the purpose for which it is processed.",
    ],
  },
  {
    heading: "14. Account Deletion",
    paragraphs: [
      "You can request deletion of your Netaprep account through the app. Account deletion removes the account and associated information from many of our active systems, including profile data, learning and game progress, community content and related activity, follows, private conversations and blocks, notification-device registrations, job applications you submitted, and job listings and applications associated with your employer account.",
      "Certain financial and Apple purchase transaction records may be retained for accounting, purchase-verification, and fraud-prevention purposes. When those records are retained, we remove the direct user association and, where applicable, email address. Security audit records may also be retained with direct account identifiers removed.",
      "Some third-party copies or backups may take additional time to expire or be deleted.",
    ],
  },
  {
    heading: "15. Your Choices",
    paragraphs: [
      "You can update supported profile information and privacy preferences in the app, manage device notification permissions, replace or remove your profile image, block users through available controls, and request account deletion. You may also contact us with privacy questions or requests.",
    ],
  },
  {
    heading: "16. Children",
    paragraphs: [
      "Netaprep is not directed to children under 13. We do not knowingly collect personal information from children under 13. If we learn that a child under 13 has provided personal information, we will take reasonable steps to delete it. For questions or concerns, contact info@netaprep.com.",
    ],
  },
  {
    heading: "17. Changes and Contact",
    paragraphs: [
      "We may update this Privacy Policy as our services or legal requirements change. We will make the updated policy available on this page and update the revision date.",
      "For questions about this Privacy Policy or how information is handled, contact info@netaprep.com.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      updated="December 12, 2026"
      intro="This Privacy Policy explains how Netaprep collects, uses, stores, and shares information when you use the Netaprep mobile application, website, and related services."
      sections={sections}
    />
  );
}
