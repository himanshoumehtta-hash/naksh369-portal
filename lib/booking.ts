// Free 20-minute fit call: Himanshou's Google Calendar booking page (an appointment schedule in his own Google Calendar).
// Paste the page's link below once it exists. Only Google's own booking-page links are accepted;
// until one is set, the site keeps offering WhatsApp to choose a time.
export const FIT_CALL_BOOKING_URL_RAW = '';

const GOOGLE_BOOKING = /^https:\/\/(calendar\.app\.google\/[A-Za-z0-9]+|calendar\.google\.com\/calendar\/(u\/\d+\/)?appointments\/schedules\/[A-Za-z0-9_-]+)\/?$/;

export const FIT_CALL_BOOKING_URL = GOOGLE_BOOKING.test(FIT_CALL_BOOKING_URL_RAW) ? FIT_CALL_BOOKING_URL_RAW : '';
