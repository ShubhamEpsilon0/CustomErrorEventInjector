import { HStack, Text } from "@chakra-ui/react";
import { FieldArray, useField } from "formik";

import { IoAddCircleOutline } from "react-icons/io5";

import FieldInput from "../primitives/FieldInput";
import { GiSplitCross } from "react-icons/gi";

interface ContextInputProps {
  ContextFormikName: string;
  ContextLabel: string;
}

const ContextInput = ({
  ContextFormikName,
  ContextLabel,
}: ContextInputProps) => {
  const [field] = useField<Record<string, string>[]>(ContextFormikName);
  return (
    <FieldArray name={ContextFormikName}>
      {({ push, remove }) => (
        <>
          <HStack justifyContent={"space-between"} width={"100%"}>
            <Text fontSize={14} fontWeight={500}>
              {ContextLabel}
            </Text>
            <IoAddCircleOutline
              size={20}
              onClick={() => {
                push({ Key: "", Value: "" });
              }}
            />
          </HStack>
          {field.value.map((_, index) => {
            return (
              <HStack key={index} alignItems={"flex-start"}>
                <FieldInput
                  formikName={`${ContextFormikName}[${index}].Key`}
                  label="Key"
                  placeHolder="Key"
                />
                <FieldInput
                  formikName={`${ContextFormikName}[${index}].Value`}
                  label="Value"
                  placeHolder="Value"
                />
                <GiSplitCross
                  size={20}
                  onClick={() => {
                    remove(index);
                  }}
                />
              </HStack>
            );
          })}
        </>
      )}
    </FieldArray>
  );
};

export default ContextInput;
