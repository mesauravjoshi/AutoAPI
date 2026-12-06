import { useEffect } from "react";

interface HelmetProps {
  title: string;
}

const Helmet = ({ title }: HelmetProps) => {
  useEffect(() => {
    document.title = title;
  }, [title]);

  return null;
};

export default Helmet;