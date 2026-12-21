import Modal from "./Modal";

function Drawer({
  open,
  onClose,
  title = "Drawer",
  position = "left",
  children,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      className={`ig-drawer ig-drawer-${position}`}
    >
      {children}
    </Modal>
  );
}

export default Drawer;