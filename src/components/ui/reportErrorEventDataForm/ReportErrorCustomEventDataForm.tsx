import { Card, VStack } from "@chakra-ui/react";
import { Formik, Form } from "formik";

import FieldInput from "../primitives/FieldInput";
import FormHeader from "../primitives/FormHeader";
import ContextInput from "./ContextInputComponent";

import { validationSchema } from "./formDataSchema";
import type { formData } from "./@types";
import { DispatchReportErrorEvent } from "../../../utils/contentScripts";
import ClearFormButton from "../primitives/buttons/ClearFormButton";
import DispatchReportErrorButton from "../primitives/buttons/DispatchReportErrorButton";

const ReportErrorCustomEventDataForm = ({ onClose }: { onClose: () => void }) => {
  return (
    <Formik<formData>
      initialValues={{
        errorCode: "",
        sourceId: "",
        fieldId: "",
        errorContext: [],
        metaData: [],
      }}
      validationSchema={validationSchema}
      validateOnBlur
      onSubmit={async (values) => {
        console.log(values)
        await DispatchReportErrorEvent(values);
      }}
    >
      {({ handleSubmit, resetForm }) => {
        return (
        
        <Form>
          <Card.Root w="400px" maxW="600px" justifyContent={"center"}>
            <Card.Header>
              <FormHeader onClose={onClose} />
            </Card.Header>
            <Card.Body>
              <VStack gap="4" w="full">
                <FieldInput
                  formikName={"errorCode"}
                  label="Error Code"
                  placeHolder="Error Code"
                />
                <FieldInput
                  formikName={"sourceId"}
                  label="Source Id"
                  placeHolder="Source Id"
                />
                <FieldInput
                  formikName={"fieldId"}
                  label="Field Id"
                  placeHolder="Field Id"
                />
                <ContextInput
                  ContextFormikName="errorContext"
                  ContextLabel="Add Error Context?"
                />
                <ContextInput
                  ContextFormikName="metaData"
                  ContextLabel="Add MetaData?"
                />
              </VStack>
            </Card.Body>
            <Card.Footer justifyContent="flex-end">
              <ClearFormButton onClick={resetForm} />
              <DispatchReportErrorButton onClick={handleSubmit} />
            </Card.Footer>
          </Card.Root>
        </Form>
      )}}
    </Formik>
  );
};

export default ReportErrorCustomEventDataForm;
