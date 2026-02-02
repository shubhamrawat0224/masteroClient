/**
 * Format status with underscores as spaces and capitalize each word
 * "in_progress" → "In Progress"
 * "pending" → "Pending"
 * "completed" → "Completed"
 */
export const formatStatus = (status) => {
  if (!status) return "";
  return status
    .split("_")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
