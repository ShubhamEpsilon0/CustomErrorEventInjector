import { Button, type ButtonProps } from "@chakra-ui/react";
interface DispatchClearErrorButtonProps extends ButtonProps {
  onClick: () => void;
}

const DispatchClearErrorButton = ({
  onClick,
  ...otherProps
}: DispatchClearErrorButtonProps) => {
  return (
    <Button
      variant="solid"
      onClick={onClick}
      colorPalette={"teal"}
      {...otherProps}
    >
      Disptach Clear State Event
    </Button>
  );
};

export default DispatchClearErrorButton;
