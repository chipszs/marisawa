import HRNavbar from "./HRNavbar";

const HRLayout = ({ children }) => {
  return (
    <>
      <HRNavbar />
      {children}
    </>
  );
};

export default HRLayout;
