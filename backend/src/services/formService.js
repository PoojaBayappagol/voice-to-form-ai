
export function extractFormFields(text) {
  const fields = [];

  const name = text.match(
    /my name is\s+([a-zA-Z]+)/i
  );

  const age = text.match(
    /(?:my age is|age is|i am)\s*(\d{1,3})/i
  );

  const email = text.match(
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
  );

  const phone = text.match(
    /(?:\+91[\s-]?)?[6-9]\d{9}/
  );

  if (name) {
    fields.push({
      id: "name",
      label: "Name",
      type: "text",
      value: name[1],
      required: true
    });
  }

  if (age) {
    fields.push({
      id: "age",
      label: "Age",
      type: "number",
      value: age[1],
      required: true
    });
  }

  if (email) {
    fields.push({
      id: "email",
      label: "Email",
      type: "email",
      value: email[0],
      required: true
    });
  }

  if (phone) {
    fields.push({
      id: "phone",
      label: "Phone Number",
      type: "tel",
      value: phone[0],
      required: true
    });
  }

  return fields;
}
