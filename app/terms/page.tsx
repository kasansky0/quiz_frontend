import type { Metadata } from "next";
import LegalDocument from "../legal/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Use | Netaprep",
  description:
    "Read the terms and conditions governing your use of Netaprep.",
  alternates: {
    canonical: "/terms",
  },
};

const sections = [
  {
    heading: "1. Acceptance of These Terms",
    paragraphs: [
      "By creating an account or using Netaprep, you agree to these Terms of Use and our Privacy Policy. If you do not agree, do not use the service.",
    ],
  },
  {
    heading: "2. The Netaprep Service",
    paragraphs: [
      "Netaprep provides educational preparation tools, practice questions, explanations, learning progress features, community features, private messaging, games, and employment-related features. We may add, change, suspend, or discontinue features as the service develops.",
    ],
  },
  {
    heading: "3. Accounts and Account Security",
    paragraphs: [
      "You are responsible for providing accurate information, protecting access to your account, and activity that occurs through your account. You must not impersonate another person, create accounts for deceptive purposes, or use the service in violation of applicable law.",
    ],
  },
  {
    heading: "4. Educational Information",
    paragraphs: [
      "Netaprep is an educational preparation resource. Practice questions, explanations, scores, and study materials are provided to support learning. Use of Netaprep does not guarantee passing an examination, obtaining a certification, meeting a licensing requirement, or achieving any particular employment outcome.",
      "You remain responsible for verifying official examination and certification requirements.",
      "Netaprep is an independent educational platform and is not affiliated with, sponsored by, or endorsed by the InterNational Electrical Testing Association (NETA). Practice questions and educational materials are provided for study and preparation purposes only and are not represented as official NETA examination questions.",
    ],
  },
  {
    heading: "5. Job Listings and Applications",
    paragraphs: [
      "You are responsible for ensuring that information you submit in a job application is accurate and not misleading. By submitting an application, you authorize Netaprep to process the application and share it with the employer associated with the listing when it is approved for employer review.",
      "Application information and relevant learning-performance statistics may be provided to that employer for recruitment and hiring purposes. Netaprep does not guarantee that a listing is current, that an employer will contact you, or that an application will result in employment. Employers are responsible for their own hiring decisions and employment practices.",
    ],
  },
  {
    heading: "6. Community Content and Messaging",
    paragraphs: [
      "You are responsible for content and communications you submit, including posts, comments, replies, profile information, and private messages. Do not share information you do not have permission to disclose.",
      "Private messages are intended for the conversation participants, but you should not assume that a recipient will keep a message confidential. Do not use messaging or community features to harass, threaten, intimidate, exploit, or deceive others.",
    ],
  },
  {
    heading: "7. User Conduct",
    paragraphs: [
      "You may not use Netaprep to post or transmit unlawful, abusive, threatening, hateful, harassing, defamatory, fraudulent, sexually exploitative, or otherwise inappropriate material; impersonate another person; spam or manipulate community activity; infringe intellectual-property or privacy rights; collect other users' information without authorization; interfere with the service; reverse engineer or attempt to compromise its systems; or use the service for unauthorized commercial solicitation.",
    ],
  },
  {
    heading: "8. User-Submitted Content",
    paragraphs: [
      "You retain rights you may have in content you submit. You grant Netaprep a non-exclusive, worldwide, royalty-free license to host, store, reproduce, process, display, and distribute that content as reasonably necessary to operate, secure, and provide the features you use.",
      "This license is limited to those service-related purposes and ends when the content is deleted from our active systems, subject to legitimate retention, backup, legal, and operational requirements.",
      "Users are responsible for ensuring that questions, answers, and other materials they submit or publish are original or that they have permission to share them. Users may not upload copyrighted materials, proprietary question banks, or confidential examination questions without authorization. Netaprep reserves the right to remove content that violates these Terms or infringes another party's rights.",
    ],
  },
  {
    heading: "9. Blocking, Reporting, and Moderation",
    paragraphs: [
      "You may use Netaprep's blocking and reporting tools to limit interactions with other users and report accounts, messages, community content, or other material that may violate these Terms. Reports may be reviewed to assess safety concerns and possible violations.",
      "Netaprep may remove content, restrict features or messaging, warn users, suspend access, or permanently terminate accounts when we reasonably believe these Terms or applicable law have been violated. Submitting a report does not guarantee that a particular action will be taken.",
    ],
  },
  {
    heading: "10. In-App Purchases",
    paragraphs: [
      "Some features or digital items may be offered through in-app purchases. Purchases made through the iOS app are processed by Apple and are subject to Apple's applicable payment, refund, and App Store terms and procedures.",
      "Purchased digital access or game credits are associated with the account and product described at the time of purchase. Do not attempt to manipulate, duplicate, reverse, or fraudulently claim purchase transactions.",
    ],
  },
  {
    heading: "11. Intellectual Property",
    paragraphs: [
      "Netaprep and its software, branding, design, and materials are owned by or licensed to Netaprep and are protected by applicable intellectual-property laws. Except as expressly permitted, you may not copy, distribute, modify, sell, or create derivative works from our service or materials without prior written permission.",
    ],
  },
  {
    heading: "12. Third-Party Services",
    paragraphs: [
      "Netaprep may rely on third-party services for features such as authentication, image hosting, push notifications, and payment processing. Your use of those third-party services may also be subject to their own terms and privacy policies.",
    ],
  },
  {
    heading: "13. Suspension and Termination",
    paragraphs: [
      "We may restrict, suspend, or permanently terminate access to all or part of Netaprep when reasonably necessary to protect users, enforce these Terms, address security or fraud concerns, comply with law, or protect the service. Where permitted by law, we may take these actions with or without prior notice.",
      "You may stop using the service and request account deletion through the app.",
    ],
  },
  {
    heading: "14. Service Availability and Disclaimer",
    paragraphs: [
      "Netaprep is provided on an as-available basis. We do not guarantee uninterrupted access, error-free operation, or that all information will always be complete or current.",
      "To the extent permitted by applicable law, we disclaim implied warranties and do not guarantee any particular educational, examination, certification, or employment result.",
    ],
  },
  {
    heading: "15. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Netaprep will not be liable for indirect, incidental, special, consequential, or punitive damages, or for loss of data, profits, business opportunities, or goodwill arising from or related to your use of the service.",
      "Nothing in these Terms excludes or limits liability that cannot legally be excluded or limited.",
    ],
  },
  {
    heading: "16. Changes and Contact",
    paragraphs: [
      "We may update these Terms as the service or applicable requirements change. When we make material changes, we will take reasonable steps to make the updated Terms available through the app or our website. Continued use after updated Terms take effect means you accept the revised Terms, to the extent permitted by law.",
      "For questions about these Terms, contact info@netaprep.com.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms of Use"
      updated="December 12, 2026"
      intro="These Terms of Use govern your access to and use of the Netaprep mobile application, website, and related services."
      sections={sections}
    />
  );
}
