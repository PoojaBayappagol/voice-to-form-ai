
function FormField({ field, onChange }) {
  const commonProps = {
    id: field.id,
    name: field.id,
    value: field.value,
    required: field.required,
    onChange: (event) =>
      onChange(field.id, event.target.value)
  };

  return (
    <div className="form-field">
      <label htmlFor={field.id}>
        {field.label}
        {field.required && <span> *</span>}
      </label>

      {field.type === "textarea" ? (
        <textarea
          {...commonProps}
          rows="3"
          placeholder={`Enter ${field.label}`}
        />
      ) : (
        <input
          {...commonProps}
          type={field.type}
          placeholder={`Enter ${field.label}`}
        />
      )}
    </div>
  );
}

export default FormField;
