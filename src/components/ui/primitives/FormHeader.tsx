import { Card, CloseButton, HStack, VStack } from "@chakra-ui/react";

const FormHeader = ({ onClose }: { onClose: () => void }) => {
  return (
    <HStack justifyContent={"space-between"}>
      <VStack alignItems={"flex-start"}>
        <Card.Title>Custom Event Data</Card.Title>
        <Card.Description>
          Fill in the Custom Event Data below.
        </Card.Description>
      </VStack>
      <CloseButton onClick={onClose} />
    </HStack>
  );
};

export default FormHeader;
