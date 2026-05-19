import Ajv, { ValidateFunction } from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

const compiled = new Map<object, ValidateFunction>();

function getValidator(schema: object): ValidateFunction {
  let validator = compiled.get(schema);
  if (!validator) {
    validator = ajv.compile(schema);
    compiled.set(schema, validator);
  }
  return validator;
}

export function validateSchema<T>(data: unknown, schema: object): asserts data is T {
  const validate = getValidator(schema);
  const valid = validate(data);

  if (!valid) {
    const details = validate.errors?.map((e) => `${e.instancePath} ${e.message}`).join('; ');
    throw new Error(`Schema validation failed: ${details}`);
  }
}
