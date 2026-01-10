export const validateRequestBody = (body, requiredFields = []) => {
  for (let field of requiredFields) {
    const value = body ? body[field] : undefined;

    if (
      value === null ||
      value === undefined ||
      (typeof value === "string" && value.trim() === "") ||
      (typeof value === "number" && value === 0)
    ) {
      return { isValid: false, message: `${field} is missing or invalid` };
    }
  }

  return { isValid: true };
};