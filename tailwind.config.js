/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1180px" } },
    extend: {
      colors: {
        ink: "#17231E", // κείμενο
        forest: "#123B2E", // σκούρες ζώνες, κεφαλίδα τιμών
        navy: "#16325C", // πίνακας ασημιού
        moss: "#2F5A4A", // δευτερεύον κείμενο σε σκούρο
        gold: "#A87B22", // κύριο χρώμα δράσης (σκούρο χρυσό, αναγνώσιμο)
        brass: "#E2C77F", // χρυσό σε σκούρο φόντο
        paper: "#F2F3EE", // φόντο
        rule: "#D5D9CF", // γραμμές
        mute: "#5A6660", // δευτερεύον κείμενο
      },
      fontFamily: {
        display: ['"GFS Didot"', "Georgia", "serif"],
        sans: ['"Commissioner"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
