import * as Yup from "Yup";

const keyValueSchema = Yup.object().shape({
  Key: Yup.string()
    .required("Key is required")
    .test("not-empty", "Key cannot be just whitespace", (val) => !!val?.trim()),
  Value: Yup.string()
    .required("Value is required")
    .test(
      "not-empty",
      "Value cannot be just whitespace",
      (val) => !!val?.trim()
    ),
});

export const validationSchema = Yup.object({
  errorCode: Yup.string()
    .trim()
    .strict(true)
    .required("Please provide an Error Code.."),
  sourceId: Yup.string()
    .trim()
    .strict(true)
    .required("Please provide an SourceId / WidgetId.."),
  fieldId: Yup.string().trim().strict(true),
  errorContext: Yup.array().of(keyValueSchema),
  metaData: Yup.array().of(keyValueSchema),
});
