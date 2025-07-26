import { Field, Input, Text } from "@chakra-ui/react";
import { ErrorMessage, Field as FormikField, useField } from "formik";

interface FieldInputProps {
  label: string;
  placeHolder?: string;
  formikName: string;
}

const FieldInput = ({ label, placeHolder, formikName }: FieldInputProps) => {
  const [field] = useField(formikName);
  return (
    <Field.Root>
      <Field.Label>{label}</Field.Label>
      <FormikField
        as={Input}
        value={field.value}
        onChange={field.onChange}
        name={formikName}
        placeholder={placeHolder}
      />
      <ErrorMessage name={formikName}>
        {(msg) => (
          <Text color="red.500" fontSize="sm">
            {msg}
          </Text>
        )}
      </ErrorMessage>
    </Field.Root>
  );
};

export default FieldInput;
