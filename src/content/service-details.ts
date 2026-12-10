export type ServiceDetail = {
  label: string;
  title: string;
  description: string;
  focus: string;
  outcomes: string[];
  steps: { title: string; description: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "application-maintenance": {
    label: "Application maintenance",
    title: "Keep your business applications dependable.",
    description:
      "Practical support for the software your team already relies on: resolve issues, maintain performance and plan updates without disrupting everyday work.",
    focus: "Reliable software, supported over time",
    outcomes: [
      "Issue triage and planned fixes",
      "Routine updates and compatibility checks",
      "Performance and reliability reviews",
    ],
    steps: [
      { title: "Review", description: "Understand the application, its dependencies and the issues affecting your team." },
      { title: "Prioritize", description: "Agree which fixes and updates matter most, then plan work around business needs." },
      { title: "Maintain", description: "Deliver updates, verify the changes and share a clear record of the work." },
    ],
  },
  "marketplace-management": {
    label: "Marketplace management",
    title: "Make marketplace operations easier to manage.",
    description:
      "Keep product listings, catalogue details and day-to-day marketplace activity organized across the channels where your customers shop.",
    focus: "Clear listings and consistent operations",
    outcomes: [
      "Listing and catalogue improvements",
      "Consistent product information across channels",
      "Operational reviews and performance reporting",
    ],
    steps: [
      { title: "Audit", description: "Review your listings, marketplace presence and current operating workflow." },
      { title: "Organize", description: "Prioritize catalogue updates and establish a repeatable process for changes." },
      { title: "Improve", description: "Track performance and refine listings and operations using the results." },
    ],
  },
  "reputation-marketing": {
    label: "Reputation marketing",
    title: "Build trust through thoughtful customer feedback.",
    description:
      "Create a consistent approach to listening, responding and learning from customer reviews across the places people evaluate your business.",
    focus: "Customer feedback turned into useful action",
    outcomes: [
      "Review monitoring and response guidance",
      "A consistent process for customer feedback",
      "Insights that inform service improvements",
    ],
    steps: [
      { title: "Listen", description: "Identify the review channels and feedback themes that matter to your customers." },
      { title: "Respond", description: "Set a helpful, consistent response approach that reflects your brand voice." },
      { title: "Learn", description: "Review recurring feedback and share practical opportunities to improve." },
    ],
  },
  "ecommerce-marketing": {
    label: "Ecommerce marketing",
    title: "Connect product discovery to online sales.",
    description:
      "Bring product content, search visibility and paid campaigns together around a clear shopping journey and measurable business goals.",
    focus: "A more coherent path from click to checkout",
    outcomes: [
      "Product and category content improvements",
      "Campaign planning aligned to the catalogue",
      "Conversion and customer journey reviews",
    ],
    steps: [
      { title: "Understand", description: "Review your products, audience, storefront and current sources of traffic." },
      { title: "Connect", description: "Align campaign messages and product pages with shopper intent." },
      { title: "Optimize", description: "Use performance data to improve discovery, engagement and conversion." },
    ],
  },
  "whatsapp-marketing": {
    label: "WhatsApp marketing",
    title: "Use WhatsApp for useful, permission-based conversations.",
    description:
      "Plan customer updates and campaign messages that are timely, relevant and respectful of each person’s consent and preferences.",
    focus: "Helpful messages, sent with care",
    outcomes: [
      "Audience and opt-in journey planning",
      "Message templates for updates and campaigns",
      "A clear cadence for replies and follow-up",
    ],
    steps: [
      { title: "Plan", description: "Define the audience, purpose and consent requirements for each message." },
      { title: "Create", description: "Develop concise message flows and a consistent brand voice." },
      { title: "Learn", description: "Review responses and opt-outs, then adjust the messaging responsibly." },
    ],
  },
  "real-estate-marketing": {
    label: "Real estate marketing",
    title: "Turn property interest into qualified conversations.",
    description:
      "Coordinate property storytelling, local reach and enquiry follow-up so buyers can find the right information and sales teams can respond clearly.",
    focus: "Property campaigns built around buyer intent",
    outcomes: [
      "Property and project campaign planning",
      "Lead-focused landing page and content guidance",
      "Enquiry follow-up and performance reviews",
    ],
    steps: [
      { title: "Position", description: "Clarify the project, audience and information buyers need before enquiring." },
      { title: "Reach", description: "Plan content and campaigns for the channels that match buyer intent." },
      { title: "Follow up", description: "Review enquiry handling and campaign results to improve the next step." },
    ],
  },
  "email-marketing": {
    label: "Email marketing",
    title: "Send email your audience will find useful.",
    description:
      "Build a practical email program around relevant updates, clear audience groups and campaigns that support lasting customer relationships.",
    focus: "Relevant communication, measured over time",
    outcomes: [
      "Audience segmentation and list hygiene",
      "Campaign calendars and email content",
      "Performance reviews and iterative improvements",
    ],
    steps: [
      { title: "Segment", description: "Understand your audience groups and the messages each group needs." },
      { title: "Create", description: "Plan and produce useful campaigns with a clear call to action." },
      { title: "Improve", description: "Review engagement and delivery signals to guide future sends." },
    ],
  },
  "local-business-marketing": {
    label: "Local business marketing",
    title: "Help nearby customers find and choose you.",
    description:
      "Strengthen local visibility with accurate business information, relevant content and campaigns designed around the communities you serve.",
    focus: "Local discovery that supports real enquiries",
    outcomes: [
      "Local search and listing consistency",
      "Location-aware content and campaign planning",
      "Review and enquiry journey improvements",
    ],
    steps: [
      { title: "Map", description: "Review your locations, local audience and how customers currently discover you." },
      { title: "Clarify", description: "Improve the information and content customers need to make a confident choice." },
      { title: "Grow", description: "Measure local engagement and refine activity around qualified enquiries." },
    ],
  },
  "packaging-design": {
    label: "Packaging design",
    title: "Make packaging clear, distinctive and ready to produce.",
    description:
      "Design packaging that communicates your product quickly, reflects your brand and works within practical format and production requirements.",
    focus: "Strong shelf presence with production in mind",
    outcomes: [
      "Packaging concept and visual direction",
      "Product information hierarchy and artwork",
      "Production-ready files for agreed formats",
    ],
    steps: [
      { title: "Brief", description: "Clarify the product, audience, packaging format and production constraints." },
      { title: "Design", description: "Develop a visual concept and refine the layout, copy and brand details." },
      { title: "Prepare", description: "Review final artwork and package files for the agreed production handoff." },
    ],
  },
  "video-editing": {
    label: "Video editing",
    title: "Turn footage into focused, polished stories.",
    description:
      "Shape raw footage into clear videos for campaigns, websites and social channels, with pacing and formats suited to the audience and platform.",
    focus: "One story, prepared for the right channels",
    outcomes: [
      "Footage selection and narrative editing",
      "Titles, captions and brand styling",
      "Platform-ready exports in agreed formats",
    ],
    steps: [
      { title: "Brief", description: "Agree on the audience, message, duration and destination for each video." },
      { title: "Edit", description: "Build a clear sequence, then refine pacing, sound and visual details." },
      { title: "Deliver", description: "Review the final cut and prepare approved versions for each channel." },
    ],
  },
};
