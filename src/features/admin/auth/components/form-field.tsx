export function FormField({
  autoComplete,
  error,
  label,
  name,
  onChange,
  placeholder,
  required = true,
  type = "text",
  value,
}: {
  autoComplete?: string;
  error?: string;
  label: string;
  name: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  type?: string;
  value: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#0D3B38]">
        {label}
      </span>
      <input
        autoComplete={autoComplete}
        className="h-12 w-full rounded-sm border border-[#0D3B38]/15 bg-white px-4 text-base text-[#525B5A] placeholder:text-[#8A9490] outline-none transition focus:border-[#CFA45A] focus:ring-4 focus:ring-[#CFA45A]/20"
        name={name}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        type={type}
        value={value}
      />
      {error ? (
        <span className="mt-2 block text-sm text-red-600">{error}</span>
      ) : null}
    </label>
  );
}
