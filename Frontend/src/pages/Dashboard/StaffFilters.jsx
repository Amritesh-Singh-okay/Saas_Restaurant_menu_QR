export default function StaffFilters({ label, options, value, onChange }) {
  return (
    <div className="staff-filters" role="group" aria-label={label}>
      {options.map(option => (
        <button key={option.id} type="button" aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}>
          {option.label} <span>{option.count}</span>
        </button>
      ))}
    </div>
  );
}
