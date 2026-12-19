export default function MaintenanceIcon({ size = 20 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" 
         viewBox="0 0 24 24"
         width={size}
         height={size} 
         fill="none" 
         stroke="white"
         strokeWidth="2" 
         strokeLinecap="round" 
         strokeLinejoin="round">

      <circle cx="12" cy="8" r="4" />
      <path d="M5 20 C5 16 8.5 14 12 14 C15.5 14 19 16 19 20" />
    </svg>
  )
}