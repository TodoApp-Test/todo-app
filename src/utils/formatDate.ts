export function formatDateTime(dateString?: string): string {
    if (!dateString) return "";

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

export function formatDate(dateString?:string) {
    if (!dateString) return "";

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${year}-${month}-${day}`;
}

export function formatDeadline(value?: string | null): string {
    if (!value) 
      return "";
    
    const date = new Date(value);
    if (isNaN(date.getTime())) 
      return "";

    const yyyy = String(date.getFullYear()).padStart(4, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    const hh = String(date.getHours()).padStart(2, "0");
    const min = String(date.getMinutes()).padStart(2, "0");
    
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

export function toVietnamTime(dateInput: string | Date): Date {
  const date = new Date(dateInput);

  return new Date(date.getTime() + 7 * 60 * 60 * 1000);
}