import { Button, type ButtonProps } from "@chakra-ui/react";

interface DispatchRemoveErrorButtonProps extends ButtonProps {
  onClick: () => void;
}

const DispatchRemoveErrorButton = ({
  onClick,
  ...otherProps
}: DispatchRemoveErrorButtonProps) => {
  return (
    <Button
      variant="solid"
      onClick={onClick}
      colorPalette={"orange"}
      {...otherProps}
    >
      Disptach Remove Error Event
    </Button>
  );
};

export default DispatchRemoveErrorButton;
