export default function Logo({ compact = false, className = "" }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}supreme-hospital-logo.png`}
      alt="Supreme Multi Speciality Hospital"
      className={`block object-contain ${compact ? "h-[60px] w-[122px]" : "h-[64px] w-[130px]"} ${className}`}
    />
  );
}
