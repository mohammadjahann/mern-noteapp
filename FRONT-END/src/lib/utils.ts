export function formatDate(date: Date) {
    return date.toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "numeric",
        day: "numeric",
    })
}