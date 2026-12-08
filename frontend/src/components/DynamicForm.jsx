
import FormField from "./FormField";

function DynamicForm({ fields, setFields }) {
  function updateField(id, value) {
    setFields(previous =>
      previous.map(field =>
        field.id === id
          ? { ...field, value }
          : field
      )
    );
  }

  function addField() {
    const newField = {
      id: `field_${Date.now()}`,
      label: "New Field",
      type: "text",
      value: "",
      required: false
    };

    setFields(previous => [...previous, newField]);
  }

  function removeField(id) {
    setFields(previous =>
      previous.filter(field => field.id !== id)
    );
  }

  function handleSubmit(event) {
    event.preventDefault();

    const formResult = Object.fromEntries(
      fields.map(field => [field.label, field.value])
    );

    console.log("Final form data:", formResult);

    alert("Form submitted successfully!");
  }

  return (
    <form className="dynamic-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <h2>Your Generated Form</h2>
        <button type="button" onClick={addField}>
          + Add Field
        </button>
      </div>

      {fields.length === 0 ? (
        <p className="empty">
          Speak your information to generate form fields.
        </p>
      ) : (
        fields.map(field => (
          <div className="field-row" key={field.id}>
            <FormField
              field={field}
              onChange={updateField}
            />

            <button
              type="button"
              className="remove-button"
              onClick={() => removeField(field.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}

      {fields.length > 0 && (
        <button className="submit-button" type="submit">
          Submit Form
        </button>
      )}
    </form>
  );
}

export default DynamicForm;
