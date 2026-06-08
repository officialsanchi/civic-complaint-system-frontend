export const CATEGORIES = [
  { id: "road", label: "Road Damage", icon: "🛣️" },
  { id: "waste", label: "Waste / Sanitation", icon: "🗑️" },
  { id: "electricity", label: "Electricity", icon: "⚡" },
  { id: "water", label: "Water Supply", icon: "💧" },
  { id: "streetlight", label: "Street Lighting", icon: "💡" },
  { id: "other", label: "Other", icon: "📋" },
];

export const STATUS_CONFIG = {
  pending: { label: "Pending", color: "#b45309", bg: "#fef3c7", dot: "#f59e0b" },
  "in-progress": { label: "In Progress", color: "#1d4ed8", bg: "#dbeafe", dot: "#3b82f6" },
  resolved: { label: "Resolved", color: "#166534", bg: "#dcfce7", dot: "#22c55e" },
  rejected: { label: "Rejected", color: "#991b1b", bg: "#fee2e2", dot: "#ef4444" },
};

export const SAMPLE_COMPLAINTS = [
  { id: "CMP-001", userId: "user1", userName: "Adaeze Obi", category: "road", title: "Large pothole on Allen Avenue", description: "There is a large pothole near the junction that has caused accidents.", location: "Allen Avenue, Ikeja", status: "in-progress", date: "2025-05-01", image: null, notifications: ["Your complaint has been received.", "A team has been assigned to inspect."] },
  { id: "CMP-002", userId: "user1", userName: "Adaeze Obi", category: "waste", title: "Overflowing dumpster near market", description: "The public dumpster hasn't been cleared for 2 weeks.", location: "Balogun Market, Lagos Island", status: "resolved", date: "2025-04-22", image: null, notifications: ["Complaint received.", "Waste cleared — issue resolved."] },
  { id: "CMP-003", userId: "user2", userName: "Emeka Chukwu", category: "electricity", title: "No power for 5 days", description: "Our entire street has been without electricity since Monday.", location: "Surulere, Lagos", status: "pending", date: "2025-05-08", image: null, notifications: ["Your complaint has been logged."] },
];