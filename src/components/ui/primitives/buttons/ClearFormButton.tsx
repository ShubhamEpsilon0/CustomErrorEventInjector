import { Button } from "@chakra-ui/react";

const ClearFormButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button
      variant="solid"
      colorPalette={"teal"}
      onClick={() => {
        onClick();
      }}
    >
      Clear Form
    </Button>
  );
};

export default ClearFormButton;
